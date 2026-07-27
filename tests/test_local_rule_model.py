"""
Tests for the CountyLocalRule model
"""
from datetime import date

import pytest
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.local_rule import CountyLocalRule


def _rule(**overrides):
    data = dict(
        county_name="San Diego",
        rule_number="5.4.3",
        title="Child Custody Recommending Counseling",
        text="Parties must attend an FCS appointment before the hearing.",
        topics=["custody", "mediation"],
        source_url="https://www.sdcourt.ca.gov/rules",
        retrieved_at=date(2026, 7, 27),
    )
    data.update(overrides)
    return CountyLocalRule(**data)


@pytest.mark.asyncio
async def test_local_rule_round_trip(test_db: AsyncSession):
    rule = _rule(embedding=[0.1, -0.2, 0.3])
    test_db.add(rule)
    await test_db.commit()
    await test_db.refresh(rule)

    assert rule.id is not None
    assert rule.topics == ["custody", "mediation"]
    assert rule.embedding == [0.1, -0.2, 0.3]
    assert rule.verified is False
    assert rule.last_reviewed is None
    assert rule.effective_date is None
    assert rule.created_at is not None


@pytest.mark.asyncio
async def test_rule_number_unique_per_county(test_db: AsyncSession):
    test_db.add(_rule())
    await test_db.commit()

    test_db.add(_rule(title="Duplicate"))
    with pytest.raises(IntegrityError):
        await test_db.commit()
    await test_db.rollback()


@pytest.mark.asyncio
async def test_same_rule_number_allowed_across_counties(test_db: AsyncSession):
    test_db.add(_rule())
    await test_db.commit()

    test_db.add(_rule(county_name="Orange", source_url="https://www.occourts.org/rules"))
    await test_db.commit()
