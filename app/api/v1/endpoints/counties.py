"""
County filing info endpoints — county-specific filing rules for the checklist.

Data lives in the county_filing_info table (seeded at startup, verified via
SQL — see docs/COUNTY_RULES.md). 404 means "county not supported yet"; the
frontend falls back to its generic checklist. Local rules are independent:
/{county_name}/local-rules always returns 200 with only verified rules.
"""
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_db, get_current_user
from app.models.county import CountyFilingInfo
from app.models.local_rule import CountyLocalRule
from app.models.user import User

router = APIRouter()


class CourthouseOut(BaseModel):
    name: str
    address: str


class FilingFeeOut(BaseModel):
    amount: int
    currency: str
    disclaimer: str


class CopiesRequiredOut(BaseModel):
    original: int
    copies: int


class LocalRulesOut(BaseModel):
    url: Optional[str] = None
    note: str


class EFilingOut(BaseModel):
    note: str


class ProcessStepOut(BaseModel):
    order: int
    title: str
    description: str
    timing: str
    condition: Optional[str] = None
    sources: List[str]


class ProcessOut(BaseModel):
    mediation_model: Optional[str] = None
    steps: List[ProcessStepOut]
    verified: bool


class VerificationOut(BaseModel):
    verified: bool
    last_reviewed: Optional[str] = None


class CountyFilingInfoOut(BaseModel):
    name: str
    courthouse: CourthouseOut
    additional_courthouses: List[CourthouseOut]
    filing_fee: FilingFeeOut
    fee_waiver_form: str
    copies_required: CopiesRequiredOut
    service_deadline: str
    court_website: str
    local_rules: LocalRulesOut
    e_filing: EFilingOut
    process: ProcessOut
    verification: VerificationOut


def _serialize_county(row: CountyFilingInfo) -> dict:
    return {
        "name": row.county_name,
        "courthouse": {"name": row.courthouse_name, "address": row.courthouse_address},
        "additional_courthouses": row.additional_courthouses or [],
        "filing_fee": {
            "amount": row.filing_fee_amount,
            "currency": row.filing_fee_currency,
            "disclaimer": row.filing_fee_disclaimer,
        },
        "fee_waiver_form": row.fee_waiver_form,
        "copies_required": {"original": row.copies_original, "copies": row.copies_count},
        "service_deadline": row.service_deadline,
        "court_website": row.court_website,
        "local_rules": {"url": row.local_rules_url, "note": row.local_rules_note},
        "e_filing": {"note": row.efiling_note},
        "process": {
            "mediation_model": row.mediation_model,
            "steps": row.process_steps or [],
            "verified": row.process_steps_verified,
        },
        "verification": {
            "verified": row.verified,
            "last_reviewed": row.last_reviewed.isoformat() if row.last_reviewed else None,
        },
    }


class LocalRuleOut(BaseModel):
    rule_number: str
    title: str
    source_url: str
    effective_date: Optional[str] = None


class LocalRulesListOut(BaseModel):
    rules: List[LocalRuleOut]


# Declared before "/{county_name}" so the specific path wins route matching
@router.get("/{county_name}/local-rules", response_model=LocalRulesListOut)
async def list_county_local_rules(
    county_name: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CountyLocalRule)
        .where(
            func.lower(CountyLocalRule.county_name) == county_name.strip().lower(),
            CountyLocalRule.verified.is_(True),
        )
        .order_by(CountyLocalRule.rule_number)
    )
    return {
        "rules": [
            {
                "rule_number": rule.rule_number,
                "title": rule.title,
                "source_url": rule.source_url,
                "effective_date": (
                    rule.effective_date.isoformat() if rule.effective_date else None
                ),
            }
            for rule in result.scalars().all()
        ]
    }


@router.get("/{county_name}", response_model=CountyFilingInfoOut)
async def get_county_filing_info(
    county_name: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CountyFilingInfo).where(
            func.lower(CountyFilingInfo.county_name) == county_name.strip().lower()
        )
    )
    row = result.scalar_one_or_none()
    if row is None:
        raise HTTPException(
            status_code=404,
            detail="Filing information is not available for this county yet",
        )
    return _serialize_county(row)
