"""
Verified local-rules retrieval for LLM drafting and the checklist UI.

Ranks a county's verified rules against the user's request: cosine similarity
over stored Vertex embeddings when a query embedding is available, otherwise
keyword-topic overlap (rules_ingest.tag_topics). Fails open — any retrieval
error returns [] so drafting never breaks on rules lookup.
"""
import asyncio
import json
import logging
import math
import os
from typing import List, Optional

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.county import CountyFilingInfo
from app.models.local_rule import CountyLocalRule
from app.services.rules_ingest import tag_topics

logger = logging.getLogger(__name__)


async def embed_query(text: str) -> Optional[list]:
    """768-dim Vertex embedding of the query, or None when unavailable. Never raises."""
    if os.getenv("USE_MOCK_LLM", "false").lower() == "true":
        return None
    if os.getenv("USE_GCP", "true").lower() != "true":
        return None
    try:
        def _embed():
            from vertexai.language_models import TextEmbeddingModel

            model = TextEmbeddingModel.from_pretrained("text-embedding-004")
            return model.get_embeddings([text[:8000]])[0].values

        return await asyncio.to_thread(_embed)
    except Exception as exc:
        logger.warning("Local-rules query embedding failed: %s", exc)
        return None


def _cosine(a: list, b: list) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    norm = math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b))
    return dot / norm if norm else 0.0


async def retrieve_rules(
    db: AsyncSession, county: str, query_text: str, k: int = 5
) -> List[CountyLocalRule]:
    """Top-k verified rules for a county, ranked by relevance to query_text."""
    try:
        result = await db.execute(
            select(CountyLocalRule).where(
                func.lower(CountyLocalRule.county_name) == county.strip().lower(),
                CountyLocalRule.verified.is_(True),
            )
        )
        rules = list(result.scalars())
        if not rules:
            return []

        try:
            query_vec = await embed_query(query_text)
        except Exception as exc:  # monkeypatched/broken embedders must not break drafting
            logger.warning("Local-rules query embedding raised: %s", exc)
            query_vec = None

        embedded = [rule for rule in rules if rule.embedding]
        if query_vec and embedded:
            embedded.sort(
                key=lambda rule: (-_cosine(query_vec, rule.embedding), rule.rule_number)
            )
            return embedded[:k]

        query_topics = set(tag_topics(query_text))
        scored = [
            (len(query_topics & set(rule.topics or [])), rule) for rule in rules
        ]
        matches = sorted(
            (pair for pair in scored if pair[0] > 0),
            key=lambda pair: (-pair[0], pair[1].rule_number),
        )
        return [rule for _, rule in matches[:k]]
    except Exception:
        logger.exception("Local-rules retrieval failed; returning no rules")
        return []


def _intake_text(draft_data: List[dict]) -> str:
    parts = []
    for draft in draft_data:
        for value in (draft.get("question_data") or {}).values():
            parts.append(json.dumps(value) if isinstance(value, (dict, list)) else str(value))
    return " ".join(parts)


async def verified_mediation_model(db: AsyncSession, county: str) -> Optional[str]:
    """The county's mediation model, only once its process steps are human-verified."""
    try:
        result = await db.execute(
            select(CountyFilingInfo).where(
                func.lower(CountyFilingInfo.county_name) == county.strip().lower()
            )
        )
        row = result.scalar_one_or_none()
        return row.mediation_model if row and row.process_steps_verified else None
    except Exception:
        logger.exception("Mediation-model lookup failed; omitting from prompt")
        return None


async def drafting_rules_context(db: AsyncSession, county: str, draft_data: List[dict]) -> dict:
    """Everything the drafting pipeline needs from verified county data.

    prompt_context carries keys only when there is verified content, so an
    empty county leaves the prompt, gate, and checker byte-identical to the
    pre-rules pipeline.
    """
    rules = await retrieve_rules(db, county, _intake_text(draft_data))
    prompt_context = {}
    if rules:
        prompt_context["verified_local_rules"] = [
            {"rule_number": r.rule_number, "title": r.title, "text": r.text} for r in rules
        ]
    mediation = await verified_mediation_model(db, county)
    if mediation:
        prompt_context["mediation_model"] = mediation
    return {
        "prompt_context": prompt_context,
        "allowlist": {r.rule_number: r.title for r in rules},
        "checker_rules": [
            {"rule_number": r.rule_number, "title": r.title} for r in rules
        ] or None,
    }
