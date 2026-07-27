"""
Tests for verified local rules retrieval (cosine + topic fallback, fail-open)
"""
from datetime import date

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

import app.services.local_rules_service as service
from app.models.local_rule import CountyLocalRule


def _rule(number, title, topics, embedding=None, county="San Diego", verified=True):
    return CountyLocalRule(
        county_name=county,
        rule_number=number,
        title=title,
        text=f"Text of rule {number}.",
        topics=topics,
        source_url="https://example.court/rules",
        retrieved_at=date(2026, 7, 27),
        verified=verified,
        embedding=embedding,
    )


async def _seed(test_db):
    test_db.add_all([
        _rule("5.1", "Filing Format", ["filing"], embedding=[1.0, 0.0]),
        _rule("5.2", "Custody Counseling", ["custody", "mediation"], embedding=[0.0, 1.0]),
        _rule("5.3", "Exhibits at Hearings", ["hearings"], embedding=[0.7, 0.7]),
        _rule("5.9", "Unverified Rule", ["custody"], embedding=[0.0, 1.0], verified=False),
        _rule("9.9", "Other County", ["custody"], embedding=[0.0, 1.0], county="Alpine"),
    ])
    await test_db.commit()


@pytest.mark.asyncio
async def test_cosine_ranking_orders_by_query_similarity(test_db: AsyncSession, monkeypatch):
    await _seed(test_db)

    async def fake_embed(text):
        return [0.0, 1.0]  # closest to rule 5.2, then 5.3, then 5.1
    monkeypatch.setattr(service, "embed_query", fake_embed)

    rules = await service.retrieve_rules(test_db, "San Diego", "custody dispute", k=2)

    assert [r.rule_number for r in rules] == ["5.2", "5.3"]


@pytest.mark.asyncio
async def test_unverified_and_other_county_rules_are_never_returned(test_db, monkeypatch):
    await _seed(test_db)

    async def fake_embed(text):
        return [0.0, 1.0]
    monkeypatch.setattr(service, "embed_query", fake_embed)

    rules = await service.retrieve_rules(test_db, "san diego", "custody", k=10)

    numbers = [r.rule_number for r in rules]
    assert "5.9" not in numbers  # unverified
    assert "9.9" not in numbers  # other county


@pytest.mark.asyncio
async def test_topic_fallback_when_embedding_unavailable(test_db, monkeypatch):
    await _seed(test_db)

    async def no_embed(text):
        return None
    monkeypatch.setattr(service, "embed_query", no_embed)

    rules = await service.retrieve_rules(
        test_db, "San Diego", "We disagree about custody and want mediation before the hearing", k=2
    )

    assert rules
    assert rules[0].rule_number == "5.2"  # custody + mediation overlap beats hearings


@pytest.mark.asyncio
async def test_topic_fallback_returns_nothing_without_overlap(test_db, monkeypatch):
    await _seed(test_db)

    async def no_embed(text):
        return None
    monkeypatch.setattr(service, "embed_query", no_embed)

    rules = await service.retrieve_rules(test_db, "San Diego", "unrelated request", k=5)

    assert rules == []


@pytest.mark.asyncio
async def test_no_verified_rules_returns_empty(test_db):
    rules = await service.retrieve_rules(test_db, "Nowhere", "custody", k=5)
    assert rules == []


@pytest.mark.asyncio
async def test_embedding_failure_fails_open_to_topics(test_db, monkeypatch):
    await _seed(test_db)

    async def broken_embed(text):
        raise RuntimeError("vertex down")
    monkeypatch.setattr(service, "embed_query", broken_embed)

    rules = await service.retrieve_rules(test_db, "San Diego", "custody mediation", k=1)

    assert [r.rule_number for r in rules] == ["5.2"]
