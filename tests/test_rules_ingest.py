"""
Tests for local rules ingestion parsing (app/services/rules_ingest.py)
"""
import io
from datetime import date

from app.services.rules_ingest import (
    build_rule_records,
    dedupe_rules,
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


def test_split_rules_two_line_headings_with_rule_prefix():
    # San Diego's PDF puts the number alone on one line, title on the next,
    # with doubled spaces from PDF extraction
    text = (
        " Rule  5.1.5  \n"
        " Family  Law  Divisions  and Venue  \n"
        " Each family law case is assigned to a division based on venue.\n"
        "Rule 5.1.6\n"
        "Notice to Court and Sanctions\n"
        "Parties must notify the court of settlement.\n"
    )
    rules = split_rules(text)

    assert [r["rule_number"] for r in rules] == ["5.1.5", "5.1.6"]
    assert rules[0]["title"] == "Family Law Divisions and Venue"
    assert "assigned to a division" in rules[0]["text"]
    assert rules[1]["title"] == "Notice to Court and Sanctions"


def test_split_rules_repairs_pdf_hyphen_splits():
    text = (
        "Rule 5.1.9\n"
        "Imaged Cases and Partial -Imaged Cases\n"
        "Self -represented parties must follow the same 10 -day deadlines.\n"
    )
    rules = split_rules(text)

    assert rules[0]["title"] == "Imaged Cases and Partial-Imaged Cases"
    assert "Self-represented" in rules[0]["text"]
    assert "10-day deadlines" in rules[0]["text"]


def test_split_rules_splits_run_on_titles_at_first_sentence():
    text = (
        "Rule 5.1.7 Requirement for Current Contact Information. It is the obligation\n"
        "of all self-represented litigants to keep their address current.\n"
    )
    rules = split_rules(text)

    assert rules[0]["title"] == "Requirement for Current Contact Information"
    assert rules[0]["text"].startswith("It is the obligation")
    assert "address current" in rules[0]["text"]


def test_split_rules_uppercase_rule_prefix_and_plain_numbers():
    # Riverside: "RULE 5100" alone, ALL-CAPS title on the next line
    text = (
        "RULE 5100  \n APPLICATION OF RULES  \n"
        "These rules apply to all family law matters.\n"
        "RULE 5155  \n CHILD CUSTODY RECOMMENDING COUNSELING  \n"
        "All parties must attend counseling before the hearing.\n"
    )
    rules = split_rules(text)

    assert [r["rule_number"] for r in rules] == ["5100", "5155"]
    assert rules[0]["title"] == "APPLICATION OF RULES"
    assert "family law matters" in rules[0]["text"]


def test_split_rules_skips_rule_history_notes():
    # Orange: every rule is followed by a "Rule 700 Amended effective..." note
    text = (
        "Rule  700 Subject Matter of the Family Law Court\n"
        "The family law court hears all matters under the Family Code.\n"
        "Rule 700 Amended effective January 1, 2025; (Adopted eff. January 1, 1987)\n"
        "Rule  701. Assignment of Family Law Cases\n"
        "Cases are assigned to departments by the presiding judge.\n"
        "Rule 701 Adopted effective July 1, 1984\n"
    )
    rules = split_rules(text)

    assert [r["rule_number"] for r in rules] == ["700", "701"]
    assert rules[0]["title"] == "Subject Matter of the Family Law Court"
    assert "Amended effective" in rules[0]["text"]  # history stays in the body


def test_split_rules_bare_numbers_without_prefix_are_ignored():
    # A year at a line start must not become a rule
    rules = split_rules("2025 The court adopted new procedures.\n")
    assert rules == []


def test_split_rules_repairs_digit_split_heading_numbers():
    # pypdf sometimes splits digits in headings: "RULE 5 110"
    text = (
        "RULE 5 110 \n"
        "REQUEST FOR ORDERS  \n"
        "Requests for Orders shall use mandatory forms.\n"
    )
    rules = split_rules(text)

    assert [r["rule_number"] for r in rules] == ["5110"]
    assert rules[0]["title"] == "REQUEST FOR ORDERS"


def test_dedupe_rules_keeps_longest_text_per_number():
    # Tables of contents produce near-empty duplicates of every rule
    rules = [
        {"rule_number": "5100", "title": "APPLICATION OF RULES", "text": ""},
        {"rule_number": "5100", "title": "APPLICATION OF RULES", "text": "These rules apply."},
        {"rule_number": "5101", "title": "WHERE TO FILE", "text": "File in the proper venue."},
    ]
    deduped = dedupe_rules(rules)

    assert len(deduped) == 2
    assert deduped[0]["text"] == "These rules apply."


def test_split_rules_body_number_references_are_not_headings():
    # "5.2.5 and California Rules of Court..." is a cross-reference, not a rule
    text = (
        "Rule 5.5.5\n"
        "Exhibits\n"
        "Parties must comply with rule\n"
        "5.2.5 and California Rules of Court, rule 2.1040, unless excused.\n"
    )
    rules = split_rules(text)

    assert [r["rule_number"] for r in rules] == ["5.5.5"]
    assert "unless excused" in rules[0]["text"]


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
