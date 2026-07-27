"""
Startup seed for county_local_rules from data/local_rules/*.json.

Insert-if-missing keyed by (county_name, rule_number); existing rows are
NEVER updated, so verification flags flipped via SQL in production survive
deploys. Sibling <slug>.embeddings.json files (rule_number -> vector) are
attached to new rows when present. See docs/COUNTY_RULES.md.
"""
import json
import logging
from datetime import date
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from app.models.local_rule import CountyLocalRule

logger = logging.getLogger(__name__)

DATA_DIR = Path(__file__).resolve().parent.parent.parent / "data" / "local_rules"


def _load_records(data_dir: Path) -> list:
    records = []
    for rules_file in sorted(data_dir.glob("*.json")):
        if rules_file.name.endswith(".embeddings.json"):
            continue
        rules = json.loads(rules_file.read_text())
        embeddings_file = rules_file.with_name(
            rules_file.name.replace(".json", ".embeddings.json")
        )
        embeddings = (
            json.loads(embeddings_file.read_text()) if embeddings_file.exists() else {}
        )
        for rule in rules:
            records.append({
                **rule,
                "effective_date": (
                    date.fromisoformat(rule["effective_date"])
                    if rule.get("effective_date") else None
                ),
                "retrieved_at": date.fromisoformat(rule["retrieved_at"]),
                "embedding": embeddings.get(rule["rule_number"]),
            })
    return records


async def seed_local_rules(session_maker, data_dir: Path = DATA_DIR) -> None:
    """Insert missing rules; never touch rows that already exist."""
    if not data_dir.is_dir():
        logger.warning("local rules seed: %s missing, skipping", data_dir)
        return
    records = _load_records(data_dir)
    async with session_maker() as session:
        existing = set(
            (await session.execute(
                select(CountyLocalRule.county_name, CountyLocalRule.rule_number)
            )).all()
        )
        missing = [
            r for r in records
            if (r["county_name"], r["rule_number"]) not in existing
        ]
        if not missing:
            return
        session.add_all(CountyLocalRule(**record) for record in missing)
        try:
            await session.commit()
            logger.info("local rules seed: inserted %d rules", len(missing))
        except IntegrityError:
            # Another worker seeded concurrently during startup; theirs won
            await session.rollback()
            logger.info("local rules seed: concurrent insert detected, skipping")
