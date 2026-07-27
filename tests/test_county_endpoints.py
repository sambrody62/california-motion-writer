"""
County filing info endpoint: GET /api/v1/counties/{county_name}
Local rules endpoint: GET /api/v1/counties/{county_name}/local-rules
"""
from datetime import date

import pytest
from httpx import AsyncClient
from sqlalchemy import update

from app.models.local_rule import CountyLocalRule
from app.services.county_seed import seed_county_filing_info
from app.services.local_rules_seed import seed_local_rules

pytestmark = pytest.mark.asyncio


async def _register_and_login(client: AsyncClient) -> dict:
    await client.post("/api/v1/auth/register", json={
        "email": "filer@example.com",
        "password": "filerpass123",
        "full_name": "Filer User",
    })
    response = await client.post(
        "/api/v1/auth/token",
        data={"username": "filer@example.com", "password": "filerpass123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


async def test_county_info_requires_auth(client_with_db):
    client, _ = client_with_db
    response = await client.get("/api/v1/counties/San%20Diego")
    assert response.status_code == 401


async def test_unknown_county_returns_404(client_with_db):
    client, session_maker = client_with_db
    await seed_county_filing_info(session_maker)
    headers = await _register_and_login(client)

    response = await client.get("/api/v1/counties/Alpine", headers=headers)
    assert response.status_code == 404


async def test_san_diego_full_payload(client_with_db):
    client, session_maker = client_with_db
    await seed_county_filing_info(session_maker)
    headers = await _register_and_login(client)

    response = await client.get("/api/v1/counties/San%20Diego", headers=headers)
    assert response.status_code == 200
    body = response.json()

    assert body["name"] == "San Diego"
    assert body["courthouse"]["address"] == "1100 Union Street, San Diego, CA 92101"
    assert len(body["additional_courthouses"]) == 3
    assert body["filing_fee"]["amount"] == 60
    assert body["filing_fee"]["currency"] == "USD"
    assert body["fee_waiver_form"] == "FW-001"
    assert body["copies_required"] == {"original": 1, "copies": 2}
    assert "16 court days" in body["service_deadline"]
    assert body["court_website"] == "https://www.sdcourt.ca.gov"
    assert body["local_rules"]["url"] is None
    assert "Local Rules" in body["local_rules"]["note"]
    assert "E-filing" in body["e_filing"]["note"]
    assert body["verification"] == {"verified": False, "last_reviewed": None}

    process = body["process"]
    assert process["mediation_model"] == "recommending"
    assert process["verified"] is False
    assert [s["order"] for s in process["steps"]] == [1, 2, 3, 4, 5, 6]
    assert process["steps"][2]["condition"] == "custody_visitation"


async def test_county_lookup_is_case_insensitive(client_with_db):
    client, session_maker = client_with_db
    await seed_county_filing_info(session_maker)
    headers = await _register_and_login(client)

    response = await client.get("/api/v1/counties/san%20diego", headers=headers)
    assert response.status_code == 200
    assert response.json()["name"] == "San Diego"


async def test_local_rules_requires_auth(client_with_db):
    client, _ = client_with_db
    response = await client.get("/api/v1/counties/San%20Diego/local-rules")
    assert response.status_code == 401


async def test_local_rules_empty_when_none_verified(client_with_db):
    client, session_maker = client_with_db
    await seed_local_rules(session_maker)
    headers = await _register_and_login(client)

    response = await client.get(
        "/api/v1/counties/San%20Diego/local-rules", headers=headers
    )
    assert response.status_code == 200
    assert response.json() == {"rules": []}


async def test_local_rules_returns_only_verified_ordered(client_with_db):
    client, session_maker = client_with_db
    await seed_local_rules(session_maker)
    async with session_maker() as session:
        await session.execute(
            update(CountyLocalRule)
            .where(
                CountyLocalRule.county_name == "San Diego",
                CountyLocalRule.rule_number.in_(["5.1.2", "5.1.1"]),
            )
            .values(verified=True)
        )
        await session.execute(
            update(CountyLocalRule)
            .where(
                CountyLocalRule.county_name == "San Diego",
                CountyLocalRule.rule_number == "5.1.2",
            )
            .values(effective_date=date(2025, 1, 1))
        )
        await session.commit()
    headers = await _register_and_login(client)

    response = await client.get(
        "/api/v1/counties/san%20diego/local-rules", headers=headers
    )
    assert response.status_code == 200
    rules = response.json()["rules"]
    assert [r["rule_number"] for r in rules] == ["5.1.1", "5.1.2"]
    for rule in rules:
        assert set(rule) == {"rule_number", "title", "source_url", "effective_date"}
    assert rules[0]["title"] == "Application of Rules and Sanctions"
    assert rules[0]["source_url"].startswith("https://www.sdcourt.ca.gov")
    assert rules[0]["effective_date"] is None
    assert rules[1]["effective_date"] == "2025-01-01"


async def test_local_rules_unknown_county_returns_empty(client_with_db):
    client, session_maker = client_with_db
    await seed_local_rules(session_maker)
    headers = await _register_and_login(client)

    response = await client.get("/api/v1/counties/Alpine/local-rules", headers=headers)
    assert response.status_code == 200
    assert response.json() == {"rules": []}
