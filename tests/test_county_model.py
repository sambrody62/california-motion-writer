"""
Tests for the CountyFilingInfo model
"""
import pytest
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.county import CountyFilingInfo


def _county(**overrides):
    data = dict(
        county_name="San Diego",
        courthouse_name="San Diego Superior Court - Family Court Division (Central Division)",
        courthouse_address="1100 Union Street, San Diego, CA 92101",
        additional_courthouses=[
            {"name": "East County Division", "address": "250 E. Main St., El Cajon, CA 92020"}
        ],
        filing_fee_amount=60,
        filing_fee_disclaimer="Verify current fees with the court before filing.",
        fee_waiver_form="FW-001",
        service_deadline="Serve at least 16 court days before the hearing.",
        court_website="https://www.sdcourt.ca.gov",
        local_rules_note="Check the court website's Local Rules section.",
        efiling_note="Check the court website for e-filing requirements.",
        process_steps=[
            {
                "order": 1,
                "title": "File your FL-300",
                "description": "File at the clerk's office.",
                "timing": "Start of the process",
                "condition": None,
                "sources": ["https://www.sdcourt.ca.gov"],
            }
        ],
    )
    data.update(overrides)
    return CountyFilingInfo(**data)


@pytest.mark.asyncio
async def test_county_round_trip(test_db: AsyncSession):
    test_db.add(_county(mediation_model="recommending"))
    await test_db.commit()

    row = await test_db.get(
        CountyFilingInfo,
        (await test_db.execute(
            CountyFilingInfo.__table__.select()
        )).first().id,
    )
    assert row.county_name == "San Diego"
    assert row.additional_courthouses[0]["name"] == "East County Division"
    assert row.process_steps[0]["title"] == "File your FL-300"
    assert row.process_steps[0]["condition"] is None
    assert row.mediation_model == "recommending"
    assert row.filing_fee_currency == "USD"
    assert row.copies_original == 1
    assert row.copies_count == 2


@pytest.mark.asyncio
async def test_county_defaults(test_db: AsyncSession):
    county = _county()
    test_db.add(county)
    await test_db.commit()
    await test_db.refresh(county)

    assert county.id is not None
    assert county.verified is False
    assert county.process_steps_verified is False
    assert county.mediation_model is None
    assert county.local_rules_url is None
    assert county.last_reviewed is None
    assert county.created_at is not None


@pytest.mark.asyncio
async def test_county_name_unique(test_db: AsyncSession):
    test_db.add(_county())
    await test_db.commit()

    test_db.add(_county())
    with pytest.raises(IntegrityError):
        await test_db.commit()
    await test_db.rollback()
