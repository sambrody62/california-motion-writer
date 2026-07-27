"""
Tests for injecting verified county local rules into the RFO drafting prompt.
"""
from app.services.claude_llm_service import UPL_GUARDRAILS
from app.services.llm_service import LLMService

CONTEXT = {
    "party_role": "Petitioner",
    "county": "San Diego",
    "case_number": "23FL001234",
}

LONG_RULE_TEXT = "x" * 700

RULES = [
    {
        "rule_number": "5.5.1",
        "title": "Meet and Confer",
        "text": "Parties must meet and confer before any RFO hearing.",
    },
    {
        "rule_number": "5.2.8",
        "title": "Ex Parte Notice",
        "text": LONG_RULE_TEXT,
    },
]

# Byte-exact snapshot of _build_rfo_prompt("facts", "My draft input", CONTEXT)
# before local-rule injection existed. Absent/empty rules must not change it.
LEGACY_PROMPT = """Task: Rewrite this Request for Order (RFO) section for a California family court.

Context:
- Motion Type: Request for Order (FL-300)
- Section: facts
- Party Role: Petitioner
- County: San Diego

User's Draft Input:
My draft input

Supporting Facts:
- Case Number: 23FL001234
- Children: []
- Current Orders: None specified
- Changed Circumstances: As described

FACTS (authoritative — do not contradict):
Use ONLY dates and dollar amounts that appear in the user's input; anything else must be [TO BE COMPLETED]. Output plain text only — no markdown, no tables, no HTML entities.

Instructions:
1. Rewrite in formal court language appropriate for California family court
2. Organize into clear, numbered paragraphs
3. Start each factual assertion with specific dates when possible
4. Use "Petitioner/Respondent" not "I/me" (except in declarations)
5. Do NOT cite any statute, rule of court, case, or courthouse address. Do NOT reference other forms or filing fees.
6. Maintain professional, neutral tone
7. Focus on best interests of children (if applicable)
8. Keep concise and clear

Style Guidelines:
- Use active voice
- Short, clear sentences (max 25 words when possible)
- One point per paragraph
- Chronological order for facts
- Legal conclusions must follow factual basis

REDLINES (Never Include):
- Legal advice or strategy
- Speculation about other party's motives
- Inflammatory or emotional language
- Unsubstantiated claims
- References to settlement discussions
- Hearsay without proper foundation"""


def _prompt(context):
    return LLMService()._build_rfo_prompt("facts", "My draft input", context)


class TestNoRulesRegression:
    def test_prompt_unchanged_when_key_absent(self):
        assert _prompt(dict(CONTEXT)) == LEGACY_PROMPT

    def test_prompt_unchanged_when_list_empty(self):
        assert _prompt({**CONTEXT, "verified_local_rules": []}) == LEGACY_PROMPT


class TestVerifiedRulesBlock:
    def test_block_heading_names_county(self):
        prompt = _prompt({**CONTEXT, "verified_local_rules": RULES})
        assert (
            "VERIFIED LOCAL RULES for San Diego County — the ONLY local rules "
            "you may cite, by exact rule number:"
        ) in prompt

    def test_each_rule_listed_with_number_and_title(self):
        prompt = _prompt({**CONTEXT, "verified_local_rules": RULES})
        assert (
            "Local Rule 5.5.1 (Meet and Confer): "
            "Parties must meet and confer before any RFO hearing."
        ) in prompt
        assert "Local Rule 5.2.8 (Ex Parte Notice): " in prompt

    def test_rule_text_truncated_to_600_chars(self):
        prompt = _prompt({**CONTEXT, "verified_local_rules": RULES})
        assert "x" * 600 in prompt
        assert "x" * 601 not in prompt


class TestCitationInstruction:
    def test_original_sentence_kept_without_rules(self):
        assert (
            "5. Do NOT cite any statute, rule of court, case, or courthouse "
            "address. Do NOT reference other forms or filing fees."
        ) in _prompt(dict(CONTEXT))

    def test_swapped_when_rules_present(self):
        prompt = _prompt({**CONTEXT, "verified_local_rules": RULES})
        assert (
            "Do NOT cite any statute, rule of court, case, or courthouse address."
            not in prompt
        )
        assert "5. Do NOT cite any statute, case, or courthouse address." in prompt
        assert (
            "The verified local rules listed above MAY be cited by their exact "
            "rule number when directly relevant; no other rule of court may be "
            "cited."
        ) in prompt
        assert "Do NOT reference other forms or filing fees." in prompt


class TestMediationModelLine:
    def test_recommending_line_present(self):
        prompt = _prompt({**CONTEXT, "mediation_model": "recommending"})
        assert "- Custody Mediation Model: recommending (county-verified)" in prompt

    def test_confidential_line_present(self):
        prompt = _prompt({**CONTEXT, "mediation_model": "confidential"})
        assert "- Custody Mediation Model: confidential (county-verified)" in prompt

    def test_absent_means_no_line(self):
        assert "Custody Mediation Model" not in _prompt(dict(CONTEXT))


class TestUplGuardrails:
    def test_exception_for_verified_local_rules(self):
        assert (
            "except local rules explicitly provided in the prompt as "
            "VERIFIED LOCAL RULES."
        ) in UPL_GUARDRAILS

    def test_no_authority_rule_still_present(self):
        assert "Do NOT cite any statute" in UPL_GUARDRAILS
        assert "Do NOT reference other forms or filing fees." in UPL_GUARDRAILS
