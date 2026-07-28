"""
Tests for the idempotent local rules seeder
"""
import json

import pytest
import pytest_asyncio
from sqlalchemy import delete, func, select, update
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.core.database import Base
from app.models.local_rule import CountyLocalRule
from app.services.local_rules_seed import seed_local_rules


@pytest_asyncio.fixture
async def session_maker():
    engine = create_async_engine("sqlite+aiosqlite:///:memory:", echo=False, future=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)
    await engine.dispose()


async def _count(session_maker) -> int:
    async with session_maker() as session:
        return (await session.execute(select(func.count(CountyLocalRule.id)))).scalar()


@pytest.mark.asyncio
async def test_seed_loads_all_county_rule_files(session_maker):
    await seed_local_rules(session_maker)

    async with session_maker() as session:
        counties = set(
            (await session.execute(select(CountyLocalRule.county_name).distinct())).scalars()
        )
        assert counties == {"San Diego", "Los Angeles", "Orange", "Riverside", "Sacramento"}

        ccrc = (await session.execute(
            select(CountyLocalRule).where(
                CountyLocalRule.county_name == "San Diego",
                CountyLocalRule.rule_number == "5.11.1",
            )
        )).scalar_one()
        assert "Recommending Counseling" in ccrc.title
        assert "mediation" in ccrc.topics
        assert ccrc.verified is False
        assert ccrc.source_url.startswith("https://www.sdcourt.ca.gov")


@pytest.mark.asyncio
async def test_seed_is_idempotent(session_maker):
    await seed_local_rules(session_maker)
    first = await _count(session_maker)
    await seed_local_rules(session_maker)

    assert await _count(session_maker) == first


@pytest.mark.asyncio
async def test_seed_preserves_verification_edits_and_restores_deletions(session_maker):
    await seed_local_rules(session_maker)
    total = await _count(session_maker)

    async with session_maker() as session:
        await session.execute(
            update(CountyLocalRule)
            .where(
                CountyLocalRule.county_name == "San Diego",
                CountyLocalRule.rule_number == "5.11.1",
            )
            .values(verified=True)
        )
        await session.execute(
            delete(CountyLocalRule).where(CountyLocalRule.county_name == "Orange")
        )
        await session.commit()

    await seed_local_rules(session_maker)

    assert await _count(session_maker) == total
    async with session_maker() as session:
        ccrc = (await session.execute(
            select(CountyLocalRule).where(
                CountyLocalRule.county_name == "San Diego",
                CountyLocalRule.rule_number == "5.11.1",
            )
        )).scalar_one()
        assert ccrc.verified is True


@pytest.mark.asyncio
async def test_seed_attaches_embeddings_when_present(session_maker, tmp_path):
    rules = [{
        "county_name": "Testville",
        "rule_number": "1.1",
        "title": "Test Rule",
        "text": "Some text.",
        "topics": ["filing"],
        "source_url": "https://example.court",
        "effective_date": None,
        "retrieved_at": "2026-07-27",
        "verified": False,
    }]
    (tmp_path / "testville.json").write_text(json.dumps(rules))
    (tmp_path / "testville.embeddings.json").write_text(json.dumps({"1.1": [0.5, 0.5]}))

    await seed_local_rules(session_maker, data_dir=tmp_path)

    async with session_maker() as session:
        rule = (await session.execute(select(CountyLocalRule))).scalar_one()
        assert rule.embedding == [0.5, 0.5]
