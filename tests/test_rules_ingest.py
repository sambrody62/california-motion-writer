"""
Tests for local rules ingestion parsing (app/services/rules_ingest.py)
"""
import io
from datetime import date

from app.services.rules_ingest import (
    build_rule_records,
    extract_pdf_text,
    split_rules,
    tag_topics,
)

SAMPLE = """
DIVISION V — FAMILY LAW

Rule 5.1.2 Format of Papers
All papers filed in family law departments must comply with the California
Rules of Court and include the department number on the first page.

Rule 5.4.3 Child Custody Recommending Counseling
Parties with custody or visitation disputes must attend an appointment with
Family Court Services before the hearing. The counselor's written
recommendation is provided to the court.

Rule 5.9 Ex Parte Applications
Ex parte applications must be presented on the local emergency application
form and noticed by 10:00 a.m. the preceding court day.
"""


def test_split_rules_finds_all_rules_with_numbers_and_titles():
    rules = split_rules(SAMPLE)

    assert [r["rule_number"] for r in rules] == ["5.1.2", "5.4.3", "5.9"]
    assert rules[0]["title"] == "Format of Papers"
    assert rules[1]["title"] == "Child Custody Recommending Counseling"
    assert "Family Court Services" in rules[1]["text"]
    assert "preceding court day" in rules[2]["text"]


def test_split_rules_handles_rule_prefix_variants():
    text = "5.14. Tentative Rulings\nTentative rulings are posted online.\n"
    rules = split_rules(text)

    assert len(rules) == 1
    assert rules[0]["rule_number"] == "5.14"
    assert rules[0]["title"] == "Tentative Rulings"


def test_split_rules_ignores_preamble_without_headings():
    rules = split_rules("SUPERIOR COURT OF CALIFORNIA\nLocal Rules effective July 1.\n")
    assert rules == []


def test_tag_topics_maps_keywords():
    assert "mediation" in tag_topics("Family Court Services recommending counseling")
    assert "custody" in tag_topics("custody and visitation schedules")
    assert "ex_parte" in tag_topics("Ex parte applications for emergency orders")
    assert "filing" in tag_topics("format of papers filed with a cover sheet")
    assert tag_topics("nothing relevant here") == []


def test_build_rule_records_shapes_seed_entries():
    records = build_rule_records(
        county="San Diego",
        raw_text=SAMPLE,
        source_url="https://www.sdcourt.ca.gov/rules",
        retrieved_at=date(2026, 7, 27),
    )

    assert len(records) == 3
    record = records[1]
    assert record["county_name"] == "San Diego"
    assert record["rule_number"] == "5.4.3"
    assert record["source_url"] == "https://www.sdcourt.ca.gov/rules"
    assert record["retrieved_at"] == "2026-07-27"
    assert record["verified"] is False
    assert "mediation" in record["topics"]


def test_extract_pdf_text_reads_generated_pdf():
    from reportlab.lib.pagesizes import letter
    from reportlab.pdfgen import canvas

    buffer = io.BytesIO()
    pdf = canvas.Canvas(buffer, pagesize=letter)
    pdf.drawString(72, 720, "Rule 5.1.2 Format of Papers")
    pdf.drawString(72, 700, "All papers must comply with the rules.")
    pdf.save()

    text = extract_pdf_text(buffer.getvalue())

    assert "Rule 5.1.2 Format of Papers" in text
    assert "All papers must comply" in text
