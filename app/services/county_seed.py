"""
Startup seed for county_filing_info.

Inserts counties that are missing and NEVER updates existing rows, so
verification edits made directly in the database (verified flags, corrected
fees) survive every deploy. Values ported from the former frontend dataset
(frontend/src/data/countyFilingInfo.ts); process steps and mediation models
come from official court sources and ship unverified until human review.
See docs/COUNTY_RULES.md.
"""
import logging

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from app.models.county import CountyFilingInfo

logger = logging.getLogger(__name__)

VERIFY_WITH_COURT_DISCLAIMER = (
    "Please verify with your local court as fees may change. "
    "Call or visit the courthouse for current rates."
)

SERVICE_DEADLINE_TEXT = (
    "Serve at least 16 court days before the hearing; "
    "add 5 calendar days if serving by mail."
)

LOCAL_RULES_NOTE = (
    "Check the court website's Local Rules section for family law requirements "
    "before filing — local rules cover mandatory local forms, department "
    "assignment, and hearing scheduling procedures."
)

EFILING_CHECK_NOTE = (
    "E-filing may be available or required in this county. Check the court "
    "website for current e-filing requirements for family law before filing "
    "on paper."
)

SELF_HELP_URL = "https://selfhelp.courts.ca.gov"

RECOMMENDING_MEDIATION = (
    "If custody or visitation is at issue, this county uses child custody "
    "recommending counseling: you attend an appointment with a court counselor "
    "before your hearing, and if you and the other parent do not reach an "
    "agreement, the counselor's written recommendation goes to the judge. "
    "Prepare for this appointment as seriously as for the hearing itself."
)

CONFIDENTIAL_MEDIATION = (
    "If custody or visitation is at issue, this county uses confidential child "
    "custody mediation: the mediator helps you and the other parent try to "
    "reach an agreement, and does not report a recommendation to the judge if "
    "you do not agree."
)


def _process_steps(court_website: str, mediation_description: str) -> list:
    """Statewide RFO baseline with the county's mediation step spliced in."""
    statewide = [SELF_HELP_URL]
    county = [court_website, SELF_HELP_URL]
    return [
        {
            "order": 1,
            "title": "File your Request for Order (FL-300)",
            "description": "File your motion at the clerk's office. The clerk "
                           "assigns your hearing date and stamps your copies.",
            "timing": "Start of the process",
            "condition": None,
            "sources": statewide,
        },
        {
            "order": 2,
            "title": "Serve the other party and file proof of service",
            "description": "Someone 18 or older (not you) delivers the filed "
                           "papers to the other party; then file the proof of "
                           "service (FL-330 or FL-335) with the court.",
            "timing": SERVICE_DEADLINE_TEXT,
            "condition": None,
            "sources": statewide,
        },
        {
            "order": 3,
            "title": "Child custody mediation / counseling",
            "description": mediation_description,
            "timing": "Before your hearing — scheduling varies by county",
            "condition": "custody_visitation",
            "sources": county,
        },
        {
            "order": 4,
            "title": "The other party may respond (FL-320)",
            "description": "The other party can file and serve a Responsive "
                           "Declaration to Request for Order.",
            "timing": "Served at least 9 court days before the hearing",
            "condition": None,
            "sources": statewide,
        },
        {
            "order": 5,
            "title": "Attend your hearing",
            "description": "Arrive early, bring your filed copies and proof of "
                           "service, and check the department posted for your case.",
            "timing": "The hearing date on your filed FL-300",
            "condition": None,
            "sources": county,
        },
        {
            "order": 6,
            "title": "Order after hearing",
            "description": "The judge's decision becomes a written order "
                           "(Findings and Order After Hearing, FL-340).",
            "timing": "After the hearing",
            "condition": None,
            "sources": statewide,
        },
    ]


def _county(
    county_name: str,
    courthouse_name: str,
    courthouse_address: str,
    court_website: str,
    mediation_model: str,
    additional_courthouses: list = (),
    local_rules_note: str = LOCAL_RULES_NOTE,
) -> dict:
    mediation_description = (
        RECOMMENDING_MEDIATION if mediation_model == "recommending"
        else CONFIDENTIAL_MEDIATION
    )
    return {
        "county_name": county_name,
        "courthouse_name": courthouse_name,
        "courthouse_address": courthouse_address,
        "additional_courthouses": list(additional_courthouses),
        "filing_fee_amount": 60,
        "filing_fee_currency": "USD",
        "filing_fee_disclaimer": VERIFY_WITH_COURT_DISCLAIMER,
        "fee_waiver_form": "FW-001",
        "copies_original": 1,
        "copies_count": 2,
        "service_deadline": SERVICE_DEADLINE_TEXT,
        "court_website": court_website,
        "local_rules_note": local_rules_note,
        "efiling_note": EFILING_CHECK_NOTE,
        "mediation_model": mediation_model,
        "process_steps": _process_steps(court_website, mediation_description),
        "process_steps_verified": False,
        "verified": False,
    }


COUNTY_SEED_DATA = [
    _county(
        "San Diego",
        "San Diego Superior Court - Family Court Division (Central Division)",
        "1100 Union Street, San Diego, CA 92101",
        "https://www.sdcourt.ca.gov",
        "recommending",
        additional_courthouses=[
            {"name": "East County Division", "address": "250 E. Main St., El Cajon, CA 92020"},
            {"name": "North County Division", "address": "325 S. Melrose Dr., Vista, CA 92081"},
            {"name": "South County Division", "address": "500 3rd Ave., Chula Vista, CA 91910"},
        ],
    ),
    _county(
        "Los Angeles",
        "Los Angeles Superior Court - Family Court Division",
        "111 North Hill Street, Los Angeles, CA 90012",
        "https://www.lacourt.org",
        "confidential",
        local_rules_note=LOCAL_RULES_NOTE + (
            " Los Angeles County has multiple family law courthouses — confirm "
            "which courthouse serves your case before filing."
        ),
    ),
    _county(
        "Orange",
        "Orange County Superior Court - Family Court Division",
        "700 Civic Center Drive West, Santa Ana, CA 92701",
        "https://www.occourts.org",
        # OC local rule 703: "Mediations are confidential."
        "confidential",
    ),
    _county(
        "Riverside",
        "Riverside County Superior Court - Family Court Division",
        "4050 Main Street, Riverside, CA 92501",
        "https://www.riverside.courts.ca.gov",
        "recommending",
    ),
    _county(
        "Sacramento",
        "Sacramento County Superior Court - Family Court Division",
        "813 6th Street, Sacramento, CA 95814",
        "https://www.saccourt.ca.gov",
        "recommending",
    ),
]


async def seed_county_filing_info(session_maker) -> None:
    """Insert missing counties; never touch rows that already exist."""
    async with session_maker() as session:
        existing = set(
            (await session.execute(select(CountyFilingInfo.county_name))).scalars()
        )
        missing = [d for d in COUNTY_SEED_DATA if d["county_name"] not in existing]
        if not missing:
            return
        session.add_all(CountyFilingInfo(**data) for data in missing)
        try:
            await session.commit()
            logger.info("county seed: inserted %d counties", len(missing))
        except IntegrityError:
            # Another worker seeded concurrently during startup; theirs won
            await session.rollback()
            logger.info("county seed: concurrent insert detected, skipping")
