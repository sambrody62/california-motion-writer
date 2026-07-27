"""
Tests for the idempotent county filing info seeder
"""
import pytest
import pytest_asyncio
from sqlalchemy import select, update, delete
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.core.database import Base
from app.models.county import CountyFilingInfo
from app.services.county_seed import seed_county_filing_info

SEEDED_COUNTIES = {"San Diego", "Los Angeles", "Orange", "Riverside", "Sacramento"}


@pytest_asyncio.fixture
async def session_maker():
    engine = create_async_engine("sqlite+aiosqlite:///:memory:", echo=False, future=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)
    await engine.dispose()


async def _all_counties(session_maker) -> dict:
    async with session_maker() as session:
        rows = (await session.execute(select(CountyFilingInfo))).scalars().all()
        return {row.county_name: row for row in rows}


@pytest.mark.asyncio
async def test_seed_inserts_five_counties(session_maker):
    await seed_county_filing_info(session_maker)

    counties = await _all_counties(session_maker)
    assert set(counties) == SEEDED_COUNTIES

    sd = counties["San Diego"]
    assert sd.filing_fee_amount == 60
    assert len(sd.additional_courthouses) == 3
    assert sd.court_website == "https://www.sdcourt.ca.gov"
    assert sd.verified is False
    assert sd.process_steps_verified is False
    assert sd.mediation_model == "recommending"

    fcs_steps = [
        step for step in sd.process_steps
        if step["condition"] == "custody_visitation"
    ]
    assert fcs_steps, "San Diego must have a conditional mediation/FCS step"
    assert "recommend" in fcs_steps[0]["description"].lower()
    assert all(step["sources"] for step in sd.process_steps)

    # Confirmed from local rules: LASC rule 5.19 and OC rule 703 both state
    # mediations are confidential; SD 5.11.2, Riverside 5155, Sacramento 5.17
    # are recommending
    assert counties["Los Angeles"].mediation_model == "confidential"
    assert counties["Orange"].mediation_model == "confidential"
    assert counties["Riverside"].mediation_model == "recommending"
    assert counties["Sacramento"].mediation_model == "recommending"


@pytest.mark.asyncio
async def test_seed_is_idempotent(session_maker):
    await seed_county_filing_info(session_maker)
    await seed_county_filing_info(session_maker)

    counties = await _all_counties(session_maker)
    assert len(counties) == len(SEEDED_COUNTIES)


@pytest.mark.asyncio
async def test_seed_never_overwrites_existing_rows(session_maker):
    await seed_county_filing_info(session_maker)

    async with session_maker() as session:
        await session.execute(
            update(CountyFilingInfo)
            .where(CountyFilingInfo.county_name == "San Diego")
            .values(verified=True, filing_fee_amount=85)
        )
        await session.commit()

    await seed_county_filing_info(session_maker)

    counties = await _all_counties(session_maker)
    assert counties["San Diego"].verified is True
    assert counties["San Diego"].filing_fee_amount == 85


@pytest.mark.asyncio
async def test_seed_restores_missing_county_without_touching_others(session_maker):
    await seed_county_filing_info(session_maker)

    async with session_maker() as session:
        await session.execute(
            update(CountyFilingInfo)
            .where(CountyFilingInfo.county_name == "San Diego")
            .values(verified=True)
        )
        await session.execute(
            delete(CountyFilingInfo).where(CountyFilingInfo.county_name == "Orange")
        )
        await session.commit()

    await seed_county_filing_info(session_maker)

    counties = await _all_counties(session_maker)
    assert set(counties) == SEEDED_COUNTIES
    assert counties["San Diego"].verified is True
    assert counties["Orange"].verified is False
