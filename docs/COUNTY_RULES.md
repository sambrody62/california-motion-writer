# County Rules Dataset

This document describes where county-specific court rules live in this
codebase, what they cover, and the workflow for adding or verifying a county.

## Why local rules matter

The Judicial Council forms this app generates (FL-300, FL-320, MC-030, FL-150,
FL-335, FW-001) are **statewide** — identical in all 58 California counties.
What varies by county is everything around them, governed by each Superior
Court's **local rules**:

- Which courthouse / division handles family law for a given case
- Mandatory **local forms** and cover sheets (e.g. San Diego's D-046 ex parte
  application, which exists only in San Diego)
- E-filing mandates vs. paper filing
- Hearing date reservation procedures and department assignment
- Filing fees and copy requirements
- Whether custody mediation is confidential or recommending (see below)

A motion packet that is perfectly formatted statewide can still be rejected at
the filing window for missing a local requirement. That is why the rollout
posture is: **statewide forms work everywhere; county-specific guidance is
only shown where we have data, and unverified data is always flagged.**

## Architecture: database-backed, seeded, never overwritten

The canonical county data lives in **Postgres**, in two tables:

| Table | Model | Contents |
|---|---|---|
| `county_filing_info` | `app/models/county.py` (`CountyFilingInfo`) | Per-county filing mechanics: courthouses, fees, copies, service deadline, court website, local-rules/e-filing notes, `mediation_model`, RFO `process_steps`, verification flags |
| `county_local_rules` | `app/models/local_rule.py` (`CountyLocalRule`) | Individual local rules: `(county_name, rule_number)` unique, title, full text, topic tags, source URL, dates, `verified`, optional `embedding` |

Both are seeded at application startup (`app/core/database.py`):

- `app/services/county_seed.py` — filing info + process steps, defined in code
- `app/services/local_rules_seed.py` — reads `data/local_rules/*.json`
  (plus sibling `<slug>.embeddings.json` files when present)

Seeding is **insert-if-missing only, keyed by county name / (county, rule
number). Existing rows are NEVER updated.** This is the load-bearing property:
verification edits made directly in the database via SQL (`verified` flags,
corrected fees, `last_reviewed` dates) survive every deploy. Changing seed
data in code only affects rows that do not exist yet.

The old frontend dataset (`frontend/src/data/countyFilingInfo.ts`) is gone;
the frontend now fetches `GET /api/v1/counties/{county_name}`
(`app/api/v1/endpoints/counties.py`, authenticated). A 404 means "county not
supported yet" and the UI falls back to a generic checklist linking the
statewide self-help center (`https://selfhelp.courts.ca.gov`) — never
fabricated specifics.

| Other location | Contents | Consumed by |
|---|---|---|
| `forms/san-diego-violation/form-config.json` | San Diego violation/enforcement filing config: courthouse divisions, filing tracks (emergency / regular / contempt), required forms per track | `app/services/violation_service.py` (backend) |

The backend fact gate (`app/services/fact_gate/authority_strip.py`)
independently strips any local rules or courthouse details the LLM invents,
so unsupported counties cannot receive hallucinated local guidance in
generated documents. This applies to unverified local-rules citations too:
the gate is a second line of defense on top of the verified-only surfacing
rule below.

## Current dataset: 158 curated family-law local rules

All ingested from primary sources with `scripts/ingest_local_rules.py`, then
hand-curated. All ship `verified=false`.

| County | Rules | Source |
|---|---|---|
| San Diego | 52 | Division V (Family Law), 2026 PDF |
| Los Angeles | 23 | Chapter 5 (Family Law) |
| Orange | 27 | Division 7 (Family Law) |
| Riverside | 17 | Title 5, Division 1 |
| Sacramento | 39 | Chapter 5 — via a 2026-04-22 web.archive.org capture, because the live saccourt.ca.gov site blocks automated fetch. **Re-verify against the live PDF during attorney review.** |

## Mediation models (verified from primary sources)

`county_filing_info.mediation_model` drives the mediation step in the RFO
process timeline. Each value below was confirmed from the county's own rules:

| County | Model | Authority |
|---|---|---|
| San Diego | recommending | rule 5.11.2 |
| Riverside | recommending | rule 5155 |
| Sacramento | recommending by default, confidential opt-in | rules 5.16 / 5.17 |
| Los Angeles | confidential | rule 5.19 |
| Orange | confidential | rule 703 ("Mediations are confidential") |

**Requirement:** `mediation_model` may only be set from the county's own
local rules or official court pages. If the model is unclear, leave it NULL —
never infer it from another county or a secondary source. Telling a parent
their mediation is confidential when the counselor actually reports a
recommendation to the judge is a serious harm.

## Verification workflow

**Never present unverified data as authoritative.** Legal filing details
change (fees especially), and a wrong specific is worse than a generic
disclaimer.

1. Everything ships dark: seed rows start with `verified=false`
   (`county_filing_info.verified`, `county_filing_info.process_steps_verified`,
   `county_local_rules.verified`). Retrieval, LLM prompting, and the UI must
   only surface **verified** local-rules rows; unverified county filing info
   renders with a "not verified — confirm with the court" notice.
2. To verify: check the row against the court's current local rules / fee
   schedule on its official website, then flip via SQL:

   ```sql
   UPDATE county_local_rules
   SET verified = true, last_reviewed = CURRENT_DATE
   WHERE county_name = 'San Diego' AND rule_number = '5.1.1';
   ```

   Because seeding never overwrites, these edits are permanent across deploys.
3. Re-review semi-annually: re-run `scripts/ingest_local_rules.py` around
   January and July (courts typically publish rule changes effective Jan 1 /
   Jul 1), diff the regenerated JSON against the committed files, and
   re-review anything that changed before flipping `verified` again.

## Adding a new county

1. Run the ingest script against the county's family-law rules PDF or page:

   ```bash
   python scripts/ingest_local_rules.py "Ventura" <url-or-file> [--source-url <url>]
   ```

2. **Curate the output JSON by hand.** The parser
   (`app/services/rules_ingest.py`) is best-effort across heterogeneous court
   sources — check rule boundaries, titles, dropped TOC noise, and topic tags
   before committing `data/local_rules/<slug>.json`.
3. Add the county's filing info and `process_steps` to
   `app/services/county_seed.py` (mediation model per the rule above).
4. Add tests: model/seed/endpoint coverage mirroring
   `tests/test_county_seed.py`, `tests/test_local_rules_seed.py`,
   `tests/test_county_endpoints.py`.
5. If the county needs a violation/enforcement flow (like San Diego's), that
   requires a per-county form config and local form PDFs — model it on
   `forms/san-diego-violation/`. Local ex parte forms differ by county; the
   San Diego flow must not be reused as-is elsewhere.

## Embeddings

`county_local_rules.embedding` (768-dim JSON) exists but is currently NULL
for all rows. Backfill by re-running the ingest script with `--embed`, which
writes `data/local_rules/<slug>.embeddings.json` (rule_number → vector via
Vertex `text-embedding-004`); the seeder attaches these to newly inserted
rows. This requires GCP credentials with Vertex AI access — the local ADC
currently lacks it. Until the backfill happens, retrieval falls back to
topic matching (`tag_topics` in `app/services/rules_ingest.py` populates the
`topics` column at ingest time).
