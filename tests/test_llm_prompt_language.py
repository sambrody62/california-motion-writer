"""
P23 / UPL Wall 2: the LLM service prompts must never instruct the model to
produce a legal strategy or select forms for the user. Guard at source level
so the banned phrasing cannot quietly return.
"""
from pathlib import Path

SERVICES = [
    Path("app/services/openai_llm_service.py"),
    Path("app/services/vertex_llm_service.py"),
]

BANNED = [
    "legal strategy",
    "Recommended legal strategy",
    "analyze_case",
]


def test_llm_services_carry_no_strategy_language():
    for service in SERVICES:
        source = service.read_text().lower()
        for phrase in BANNED:
            assert phrase.lower() not in source, f"{phrase!r} found in {service}"
