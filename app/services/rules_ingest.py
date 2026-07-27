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

# Two heading shapes across counties: "Rule 5.1.1"/"RULE 5100" alone with the
# title on the next line, and "Rule 700 Title" / "5.14. Title" on one line.
# Dotted numbers may appear without the Rule prefix (LA "5.1 APPLICABILITY");
# plain 3-4 digit numbers require it, so years at line starts don't match.
# Titles reading "Amended/Adopted effective..." are rule-history notes, not rules.
_RULE = r"(?:Rule|RULE)"
_DOTTED = r"\d+(?:\.\d+){1,3}"
_PLAIN = r"\d{3,4}"
_HISTORY = r"(?!(?:Amended|Adopted|Repealed|Renumbered|Revised|New)\b)"
_TITLE = r"[A-Z][^\n]{2,119}?"
_HEADING_RE = re.compile(
    rf"^[ \t]*(?:"
    rf"{_RULE}[ \t]+({_PLAIN}|{_DOTTED})\.?[ \t]*\n[ \t]*({_HISTORY}{_TITLE})"
    rf"|(?:{_RULE}[ \t]+({_PLAIN})|(?:{_RULE}[ \t]+)?({_DOTTED}))\.?[ \t]+({_HISTORY}{_TITLE})"
    rf")[ \t]*$",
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


def _normalize(fragment: str) -> str:
    """Collapse whitespace and repair PDF-extraction splits ("Self -Represented")."""
    fragment = re.sub(r"\s+", " ", fragment)
    return re.sub(r"(\w) -(\w)", r"\1-\2", fragment).strip()


def split_rules(text: str) -> List[dict]:
    """Split raw rules text into [{rule_number, title, text}] by headings."""
    # Repair digit-split heading numbers from PDF extraction ("RULE 5 110")
    text = re.sub(
        r"(?m)^([ \t]*(?:Rule|RULE)[ \t]+)(\d[\d. \t]*\d)[ \t]*$",
        lambda m: m.group(1) + re.sub(r"[ \t]", "", m.group(2)),
        text,
    )
    matches = list(_HEADING_RE.finditer(text))
    rules = []
    for index, match in enumerate(matches):
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        body = _normalize(text[match.end():end])
        title = _normalize(match.group(2) or match.group(5))
        # Run-on headings ("Title. Body starts here") — first sentence is the title
        if ". " in title:
            title, spill = title.split(". ", 1)
            body = f"{spill} {body}".strip()
        rules.append({
            "rule_number": match.group(1) or match.group(3) or match.group(4),
            "title": title.rstrip("."),
            "text": body,
        })
    return rules


def dedupe_rules(rules: List[dict]) -> List[dict]:
    """Keep the longest text per rule number — TOCs echo every heading with no body."""
    best = {}
    for rule in rules:
        current = best.get(rule["rule_number"])
        if current is None or len(rule["text"]) > len(current["text"]):
            best[rule["rule_number"]] = rule
    return list(best.values())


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
    # Drop dot-leader table-of-contents lines before parsing
    text = "\n".join(line for line in raw_text.splitlines() if "....." not in line)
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
        for rule in dedupe_rules(split_rules(text))
    ]
