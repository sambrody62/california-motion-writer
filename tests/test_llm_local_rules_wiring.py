"""
/llm/process-motion wires verified local rules end to end: retrieval from the
DB -> prompt context for the drafter -> fact-gate allowlist -> semantic
checker permitted source. With nothing verified, the pipeline is unchanged.
"""
from datetime import date
from unittest.mock import AsyncMock

import pytest
from httpx import AsyncClient
from sqlalchemy import update

from app.api.v1.endpoints import llm as llm_endpoint
from app.models.county import CountyFilingInfo
from app.models.local_rule import CountyLocalRule
from app.services.county_seed import seed_county_filing_info

pytestmark = pytest.mark.asyncio

PROFILE = {
    "case_number": "24FL009812N",
    "county": "San Diego",
    "is_petitioner": True,
    "party_name": "Maria Delgado",
    "other_party_name": "Jacob Delgado",
    "children_info": [],
}

DRAFT_TEXT = "We disagree about custody and want mediation before the hearing."

LLM_TEXT = (
    "Petitioner requests custody counseling pursuant to Local Rule 5.11.1. "
    "A hearing is also requested pursuant to Local Rule 99.9."
)


def _llm_result(text):
    return {
        "motion_type": "RFO",
        "sections": [{
            "step_number": 1,
            "section": "facts",
            "original_answers": {},
            "rewritten_text": text,
            "success": True,
            "error": None,
            "tokens_used": 42,
        }],
        "total_tokens": 42,
        "model": "mock-llm",
        "success": True,
    }


async def _register_and_login(client: AsyncClient) -> dict:
    await client.post("/api/v1/auth/register", json={
        "email": "wiring@example.com",
        "password": "wiringpass123",
        "full_name": "Wiring User",
    })
    response = await client.post(
        "/api/v1/auth/token",
        data={"username": "wiring@example.com", "password": "wiringpass123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


async def _create_motion(client: AsyncClient, headers: dict) -> str:
    resp = await client.post("/api/v1/profiles/", json=PROFILE, headers=headers)
    assert resp.status_code == 201, resp.text
    resp = await client.post(
        "/api/v1/motions/", json={"motion_type": "RFO", "title": "Custody RFO"}, headers=headers
    )
    assert resp.status_code == 201, resp.text
    motion_id = resp.json()["id"]
    resp = await client.post(
        f"/api/v1/motions/{motion_id}/drafts",
        json={"step_number": 1, "step_name": "facts", "question_data": {"facts_summary": DRAFT_TEXT}},
        headers=headers,
    )
    assert resp.status_code == 200, resp.text
    return motion_id


async def _seed_verified_rule(session_maker):
    async with session_maker() as session:
        session.add(CountyLocalRule(
            county_name="San Diego",
            rule_number="5.11.1",
            title="Child Custody Recommending Counseling",
            text="Parties must attend an FCS appointment before the hearing.",
            topics=["custody", "mediation"],
            source_url="https://www.sdcourt.ca.gov/rules",
            retrieved_at=date(2026, 7, 27),
            verified=True,
        ))
        await session.commit()


async def test_verified_rules_flow_through_drafter_gate_and_checker(client_with_db, monkeypatch):
    client, session_maker = client_with_db
    await _seed_verified_rule(session_maker)
    await seed_county_filing_info(session_maker)
    async with session_maker() as session:
        await session.execute(
            update(CountyFilingInfo)
            .where(CountyFilingInfo.county_name == "San Diego")
            .values(process_steps_verified=True)
        )
        await session.commit()

    headers = await _register_and_login(client)
    motion_id = await _create_motion(client, headers)

    llm_mock = AsyncMock(return_value=_llm_result(LLM_TEXT))
    monkeypatch.setattr(llm_endpoint.llm_service, "process_complete_motion", llm_mock)
    checker_mock = AsyncMock(return_value=[])
    monkeypatch.setattr(llm_endpoint.semantic_check_service, "check_text", checker_mock)

    resp = await client.post(
        "/api/v1/llm/process-motion", json={"motion_id": motion_id}, headers=headers
    )
    assert resp.status_code == 200, resp.text

    # Drafter received the retrieved rules and the verified mediation model
    profile_data = llm_mock.await_args.kwargs["profile_data"]
    rule_numbers = [r["rule_number"] for r in profile_data["verified_local_rules"]]
    assert rule_numbers == ["5.11.1"]
    assert profile_data["mediation_model"] == "recommending"

    # Gate kept the verified citation and stripped the invented one
    detail = await client.get(f"/api/v1/motions/{motion_id}", headers=headers)
    output = detail.json()["drafts"][0]["llm_output"]
    assert "Local Rule 5.11.1" in output
    assert "Local Rule 99.9" not in output

    # Checker got the same rules as a permitted source
    assert checker_mock.await_args.kwargs["verified_rules"] == [
        {"rule_number": "5.11.1", "title": "Child Custody Recommending Counseling"}
    ]


async def test_without_verified_rules_pipeline_is_unchanged(client_with_db, monkeypatch):
    client, session_maker = client_with_db
    await seed_county_filing_info(session_maker)  # process_steps_verified stays False

    headers = await _register_and_login(client)
    motion_id = await _create_motion(client, headers)

    llm_mock = AsyncMock(return_value=_llm_result(
        "A hearing is requested pursuant to Local Rule 5.5.2."
    ))
    monkeypatch.setattr(llm_endpoint.llm_service, "process_complete_motion", llm_mock)
    checker_mock = AsyncMock(return_value=[])
    monkeypatch.setattr(llm_endpoint.semantic_check_service, "check_text", checker_mock)

    resp = await client.post(
        "/api/v1/llm/process-motion", json={"motion_id": motion_id}, headers=headers
    )
    assert resp.status_code == 200, resp.text

    profile_data = llm_mock.await_args.kwargs["profile_data"]
    assert "verified_local_rules" not in profile_data
    assert "mediation_model" not in profile_data

    detail = await client.get(f"/api/v1/motions/{motion_id}", headers=headers)
    output = detail.json()["drafts"][0]["llm_output"]
    assert "Local Rule 5.5.2" not in output  # empty allowlist strips as before

    assert checker_mock.await_args.kwargs["verified_rules"] is None
