"""
Fetch and parse a county's family-law local rules into curated seed JSON.

Usage:
    python scripts/ingest_local_rules.py "San Diego" <url-or-file> [--embed]

Writes data/local_rules/<slug>.json (human-reviewed seed data) and, with
--embed, data/local_rules/<slug>.embeddings.json (rule_number -> 768-dim
vector via Vertex text-embedding-004; requires GCP credentials).

Parsing is best-effort: ALWAYS review and curate the output JSON before
committing it — see docs/COUNTY_RULES.md. Re-run ~semi-annually (rules
typically change Jan/Jul), diff, re-review.
"""
import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.services.rules_ingest import build_rule_records, extract_pdf_text  # noqa: E402

OUT_DIR = Path(__file__).resolve().parent.parent / "data" / "local_rules"


def fetch_source(source: str) -> str:
    """Read rules text from a URL or local file (PDF or text/HTML)."""
    if source.startswith("http"):
        import httpx

        response = httpx.get(
            source,
            follow_redirects=True,
            timeout=60,
            headers={"User-Agent": "FamilyCourtHelper-rules-ingest/1.0"},
        )
        response.raise_for_status()
        is_pdf = "pdf" in response.headers.get("content-type", "") or source.endswith(".pdf")
        return extract_pdf_text(response.content) if is_pdf else strip_html(response.text)
    data = Path(source).read_bytes()
    if source.endswith(".pdf"):
        return extract_pdf_text(data)
    return data.decode("utf-8", errors="replace")


def strip_html(html: str) -> str:
    html = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", html)
    html = re.sub(r"(?s)<br\s*/?>|</p>|</div>|</li>|</h[1-6]>", "\n", html)
    text = re.sub(r"(?s)<[^>]+>", " ", html)
    text = text.replace("&nbsp;", " ").replace("&amp;", "&").replace("&#167;", "§")
    return re.sub(r"[ \t]+", " ", text)


def embed_rules(records: list) -> dict:
    """rule_number -> 768-dim embedding via Vertex text-embedding-004."""
    from vertexai.language_models import TextEmbeddingModel

    model = TextEmbeddingModel.from_pretrained("text-embedding-004")
    embeddings = {}
    for start in range(0, len(records), 5):  # API batch limit
        batch = records[start:start + 5]
        results = model.get_embeddings(
            [f"{r['title']}\n{r['text']}"[:8000] for r in batch]
        )
        for record, result in zip(batch, results):
            embeddings[record["rule_number"]] = result.values
    return embeddings


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("county", help='County name, e.g. "San Diego"')
    parser.add_argument("source", help="URL or local file (PDF/HTML/text)")
    parser.add_argument("--source-url", help="Recorded source URL when reading a local file")
    parser.add_argument("--embed", action="store_true", help="Also write embeddings JSON")
    args = parser.parse_args()

    source_url = args.source_url or args.source
    raw_text = fetch_source(args.source)
    records = build_rule_records(args.county, raw_text, source_url, date.today())
    if not records:
        sys.exit("No rules parsed — check the source format against rules_ingest.py")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    slug = args.county.lower().replace(" ", "_")
    out_path = OUT_DIR / f"{slug}.json"
    out_path.write_text(json.dumps(records, indent=2, ensure_ascii=False) + "\n")
    print(f"Wrote {len(records)} rules to {out_path} — REVIEW AND CURATE before committing")

    if args.embed:
        embeddings_path = OUT_DIR / f"{slug}.embeddings.json"
        embeddings_path.write_text(json.dumps(embed_rules(records)) + "\n")
        print(f"Wrote embeddings to {embeddings_path}")


if __name__ == "__main__":
    main()
