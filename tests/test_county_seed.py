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
async def test_courthouse_addresses_match_2026_08_06_verification(session_maker):
    # Verified against live court sources 2026-08-06
    # (legal/county-verification/report/): three counties pointed at buildings
    # that do not accept family law filings.
    await seed_county_filing_info(session_maker)
    counties = await _all_counties(session_maker)

    sac = counties["Sacramento"]
    assert "Ridgeway" in sac.courthouse_name
    assert "3341 Power Inn Road" in sac.courthouse_address

    oc = counties["Orange"]
    assert "Lamoreaux" in oc.courthouse_name
    assert "341 The City Drive South" in oc.courthouse_address

    riv = counties["Riverside"]
    assert "Family Law Courthouse" in riv.courthouse_name
    assert "4175 Main Street" in riv.courthouse_address
    branch_names = " ".join(c["name"] for c in riv.additional_courthouses)
    assert "Menifee" in branch_names
    assert "Larson" in branch_names
    assert "Blythe" in branch_names

    la = counties["Los Angeles"]
    assert "Stanley Mosk" in la.courthouse_name
    assert "111 North Hill Street" in la.courthouse_address
    assert la.court_website == "https://www.lacourt.ca.gov"


@pytest.mark.asyncio
async def test_fee_disclaimer_discloses_custody_surcharge(session_maker):
    # GC 70678 adds $25 to motions modifying/enforcing custody or visitation
    # ($85 total) — the product's core use case. Statewide, so every county.
    await seed_county_filing_info(session_maker)
    counties = await _all_counties(session_maker)
    for county in counties.values():
        assert county.filing_fee_amount == 60
        assert "$25" in county.filing_fee_disclaimer
        assert "70678" in county.filing_fee_disclaimer


@pytest.mark.asyncio
async def test_county_specific_filing_guidance(session_maker):
    await seed_county_filing_info(session_maker)
    counties = await _all_counties(session_maker)

    # Venue is assigned by ZIP code in these counties — the location list is
    # not a free choice.
    assert "ZIP" in counties["San Diego"].local_rules_note
    assert "ZIP" in counties["Riverside"].local_rules_note

    # Sacramento: no family law e-filing; custody RFOs file in Room 104 with
    # local form ME-811 (Local Rule 5.15(A)).
    sac = counties["Sacramento"]
    assert "does not offer e-filing" in sac.efiling_note
    step1 = sac.process_steps[0]["description"]
    assert "Room 104" in step1
    assert "ME-811" in step1


@pytest.mark.asyncio
async def test_mandatory_local_forms_in_process_steps(session_maker):
    # San Diego Local Rule 5.5.4(B): the FCS Screening Form (SDSC #FCS-046)
    # must be filed WITH any custody/visitation RFO. Riverside Local Rule
    # 5155(I): mandatory online Parent Orientation class before the CCRC
    # appointment. Verified 2026-08-06 (legal/county-verification/report/).
    await seed_county_filing_info(session_maker)
    counties = await _all_counties(session_maker)

    sd_step1 = counties["San Diego"].process_steps[0]["description"]
    assert "FCS-046" in sd_step1

    riv_step3 = next(
        step for step in counties["Riverside"].process_steps
        if step["condition"] == "custody_visitation"
    )
    assert "Parent Orientation" in riv_step3["description"]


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
