"""
Parsing helpers for county local-rules ingestion.

Pure functions used by scripts/ingest_local_rules.py: split fetched rule text
into individual rules, tag topics, and shape seed records. Court sources are
heterogeneous, so parsing is best-effort — the output JSON is curated by hand
before it becomes seed data (see docs/COUNTY_RULES.md).
"""
import io
import re
from datetime import date
from typing import List

# "Rule 5.4.3 Title", "5.14. Title" — number needs at least one dot group so
# times ("10:00") and bare section numbers in body text don't match
_HEADING_RE = re.compile(
    r"^(?:Rule\s+)?(\d+(?:\.\d+){1,3})\.?\s+([A-Z][^\n]{2,119}?)\s*$",
    re.MULTILINE,
)

TOPIC_KEYWORDS = {
    "custody": ("custody", "visitation", "parenting plan"),
    "support": ("child support", "spousal support", "income and expense"),
    "mediation": ("mediation", "recommending counseling", "family court services"),
    "ex_parte": ("ex parte", "emergency order"),
    "hearings": ("hearing", "tentative ruling", "calendar"),
    "filing": ("filing", "filed", "format of papers", "cover sheet"),
    "service": ("proof of service", "service of process"),
}


def split_rules(text: str) -> List[dict]:
    """Split raw rules text into [{rule_number, title, text}] by headings."""
    matches = list(_HEADING_RE.finditer(text))
    rules = []
    for index, match in enumerate(matches):
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        body = re.sub(r"\s+", " ", text[match.end():end]).strip()
        rules.append({
            "rule_number": match.group(1),
            "title": match.group(2).strip().rstrip("."),
            "text": body,
        })
    return rules


def tag_topics(text: str) -> List[str]:
    lower = text.lower()
    return [
        topic for topic, keywords in TOPIC_KEYWORDS.items()
        if any(keyword in lower for keyword in keywords)
    ]


def extract_pdf_text(data: bytes) -> str:
    from pypdf import PdfReader

    reader = PdfReader(io.BytesIO(data))
    return "\n".join(page.extract_text() or "" for page in reader.pages)


def build_rule_records(
    county: str, raw_text: str, source_url: str, retrieved_at: date
) -> List[dict]:
    """Shape parsed rules into seed-JSON records (always verified=False)."""
    return [
        {
            "county_name": county,
            "rule_number": rule["rule_number"],
            "title": rule["title"],
            "text": rule["text"],
            "topics": tag_topics(rule["title"] + " " + rule["text"]),
            "source_url": source_url,
            "effective_date": None,
            "retrieved_at": retrieved_at.isoformat(),
            "verified": False,
        }
        for rule in split_rules(raw_text)
    ]
