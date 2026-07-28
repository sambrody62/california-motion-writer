"""
CountyLocalRule model — one row per family-law local rule per county.

Rules are ingested from official court sources (scripts/ingest_local_rules.py),
seeded at startup, and ship with verified=False: retrieval for LLM drafting
and the checklist UI only ever surfaces verified rules, so unreviewed content
stays dark. The embedding column stores a Vertex text-embedding vector
(768-dim) computed at ingestion; similarity ranking happens in-app.
See docs/COUNTY_RULES.md.
"""
from datetime import datetime
import uuid

from sqlalchemy import (
    Boolean, Column, Date, DateTime, JSON, String, Text, UniqueConstraint,
)

from app.core.database import Base
from app.core.uuid_type import UUID


class CountyLocalRule(Base):
    __tablename__ = "county_local_rules"

    id = Column(UUID(), primary_key=True, default=lambda: str(uuid.uuid4()))
    county_name = Column(String(100), nullable=False, index=True)
    rule_number = Column(String(30), nullable=False)
    title = Column(String(255), nullable=False)
    text = Column(Text, nullable=False)
    # e.g. ["custody", "ex_parte"] — keyword-tagged at ingestion
    topics = Column(JSON, nullable=False, default=list)

    source_url = Column(String(500), nullable=False)
    effective_date = Column(Date)
    retrieved_at = Column(Date, nullable=False)

    verified = Column(Boolean, nullable=False, default=False)
    last_reviewed = Column(Date)

    embedding = Column(JSON)  # list[float], 768-dim, nullable

    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (UniqueConstraint("county_name", "rule_number"),)
