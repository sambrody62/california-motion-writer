"""
CountyFilingInfo model — per-county filing rules, one row per California county.

Entries with verified=False hold best-effort data that has NOT been confirmed
against the court's current local rules; the API always exposes the flag so the
UI can attach a "confirm with the court" disclaimer. process_steps carries the
fully materialized "what happens next" timeline for the county (statewide
baseline + county specifics), gated separately by process_steps_verified.
See docs/COUNTY_RULES.md for the schema and verification workflow.
"""
from datetime import datetime
import uuid

from sqlalchemy import Boolean, Column, Date, DateTime, Integer, JSON, String, Text

from app.core.database import Base
from app.core.uuid_type import UUID


class CountyFilingInfo(Base):
    __tablename__ = "county_filing_info"

    id = Column(UUID(), primary_key=True, default=lambda: str(uuid.uuid4()))
    county_name = Column(String(100), nullable=False, unique=True, index=True)

    courthouse_name = Column(String(255), nullable=False)
    courthouse_address = Column(String(255), nullable=False)
    # [{"name": ..., "address": ...}] — other family law locations in the county
    additional_courthouses = Column(JSON, nullable=False, default=list)

    filing_fee_amount = Column(Integer, nullable=False)
    filing_fee_currency = Column(String(3), nullable=False, default="USD")
    filing_fee_disclaimer = Column(Text, nullable=False)
    fee_waiver_form = Column(String(20), nullable=False)
    copies_original = Column(Integer, nullable=False, default=1)
    copies_count = Column(Integer, nullable=False, default=2)
    service_deadline = Column(Text, nullable=False)

    court_website = Column(String(255), nullable=False)
    local_rules_url = Column(String(255))
    local_rules_note = Column(Text, nullable=False)
    efiling_note = Column(Text, nullable=False)

    # 'recommending' | 'confidential' | NULL when not confirmed from official
    # sources — a county election under Fam. Code § 3183; wrong is worse than absent
    mediation_model = Column(String(20))
    # [{order, title, description, timing, condition, sources}] — materialized
    # per county, no runtime composition
    process_steps = Column(JSON, nullable=False, default=list)
    process_steps_verified = Column(Boolean, nullable=False, default=False)

    verified = Column(Boolean, nullable=False, default=False)
    last_reviewed = Column(Date)

    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)
