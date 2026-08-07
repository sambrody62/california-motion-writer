# Attorney Review Packet — Family Court Helper
## 03 · Inventory of User-Facing Guidance Text (the corpus we are asking counsel to approve)

**Date:** 2026-08-04 · Prepared by the founder (non-attorney).

**Why this document exists.** Per our 2026-07-27 research (to be verified by counsel), the §6400-family framework's carve-out protects "general published factual information **written or approved by an attorney**." Our guidance text is currently written by non-attorneys. Deliverable 3 of this engagement is attorney review and approval (or required rewriting) of this corpus, plus a sustainable process for re-approval when it changes. This document tells you where every category of guidance text lives, shows representative excerpts verbatim, and explains how updates are controlled.

**Scope note.** "Guidance text" here means explanatory/educational text shown to users — not the user's own content, not LLM-generated motion prose (covered in documents 01–02), and not marketing copy (inventoried separately in `copy/` and audited in document 02, Wall 2).

---

## 1. Map of the corpus

| # | Category | Where the text lives | How it reaches users | Update control |
|---|---|---|---|---|
| 1 | Intake questions, placeholders, help text | `rfo-questions.json` (repo root) | Served by backend (`app/services/intake.py` → `/rfo/step/{n}`), rendered by `frontend/src/components/motion/QuestionField.tsx` etc. | Static JSON in git; changes require code review + deploy |
| 2 | Intake notices (deadlines etc.) | `frontend/src/components/motion/IntakeNotices.tsx` | Hardcoded in component | Git + deploy |
| 3 | Filing checklists (generic) | `frontend/src/components/motion/GenericFilingChecklist.tsx` | Hardcoded | Git + deploy |
| 4 | Filing checklists (county-specific) | `data/local_rules/*.json` + county DB (`app/services/local_rules_service.py`, `county_seed.py`) | Rendered by `FilingChecklist.tsx`, `LocalRulesSection.tsx`, `ProcessTimeline.tsx` | JSON in git + DB rows with a `verified` flag; unverified rows carry an on-screen warning |
| 5 | Emergency-resources page | `frontend/src/components/emergency/EmergencyHelp.tsx` | Hardcoded | Git + deploy |
| 6 | Legal-terms glossary | `app/services/help_system.py` (~20 terms: petitioner, respondent, RFO, declaration, ...) | Backend API | Git + deploy |
| 7 | Fact-gate correction messages | `app/services/fact_gate/` modules | Shown with the draft preview (`MotionPreviewBanners.tsx`) | Git + deploy |
| 8 | Terms / Privacy drafts | `frontend/src/components/legal/Terms.tsx`, `PrivacyPolicy.tsx` (+ `legal/drafts/` in progress) | In-app pages, marked "Draft pending attorney review" | Git + deploy; deliverable 1 of this engagement |
| 9 | **Gameplan output (LLM-generated, not static)** | Prompted from `frontend/src/components/case/gameplanPrompts.ts`; parsed by `gameplanParser.ts`; displayed by `GameplanSections.tsx` | Generated per-user at runtime | **Not controllable as published text** — see §4 |

Everything except row 9 is static, versioned in git, and changes only through code review and deployment — so an approved snapshot stays approved until we change it, and we can tie re-approval to diffs of these specific files.

## 2. Representative excerpts (verbatim)

### 2.1 Intake help text — `rfo-questions.json` (self-written, not court-sourced)
- Question: "What is the current custody arrangement?" — placeholder: "Describe who the children live with and when"
- Changed-circumstances step — placeholder: "Describe any changes in jobs, living situations, children's needs, etc." — help text: **"Courts need to know what's different now"**
- Emergency-orders step — help text: **"Emergency orders are for immediate danger or irreparable harm"**
- Best-interest step — placeholder: **"Consider their health, safety, welfare, stability, and relationships"**
- Visitation schedule — placeholder: "e.g., Every other weekend from Friday 6pm to Sunday 6pm, alternating holidays..."

*Our note for counsel:* these paraphrase legal standards (changed circumstances; irreparable harm; best-interest factors) in our own words with no citation to a court source. Wall 4 of our rubric says anything not anchorable to an official source gets rewritten or cut; this is the main body of text needing your approval or anchoring.

### 2.2 Intake notices — `IntakeNotices.tsx`
- **"Responses are typically due 9 court days after service: [computed date]. Verify with your court."**

*Our note:* states a procedural deadline rule in our own words, softened by "typically" and "verify with your court." Needs approval or a court-source anchor.

### 2.3 Generic filing checklist — `GenericFilingChecklist.tsx`
- "Print copies of your motion (original + 2 copies)"
- "Determine filing fee or apply for fee waiver (Form FW-001)"
- **"Serve a copy on the other party (at least 16 court days before hearing)"**
- "File proof of service (Form FL-335) with the court"
- "Review your county's local rules for family law — local rules may require additional local forms, cover sheets, or specific hearing scheduling steps"
- Closes with a link: "Visit the California Court self-help center" → https://selfhelp.courts.ca.gov

### 2.4 County-specific content — `FilingChecklist.tsx`, `ProcessTimeline.tsx`, `data/local_rules/*.json`
- "Print [count] original + [count] copies on white 8.5" x 11" paper" / "Prepare filing fee ($[amount]) or Form [form] for fee waiver"
- "Serve the other party (at least 16 court days before hearing; 21 days if serving by mail)"
- Mediation-model callouts, e.g.: **"Custody mediation in [county] County is recommending: the counselor's written recommendation goes to the judge if parents do not agree. Prepare for this appointment as seriously as for the hearing itself."** vs. the confidential-model variant.
- Los Angeles dataset (`data/local_rules/los_angeles.json`) contains 100+ rules with links to the court's own local-rules pages. Counties seeded: Los Angeles, San Diego, Sacramento, Orange, Riverside.
- Standing on-screen warning (`LocalRulesSection.tsx`): **"County details shown here have not been verified against the court's current local rules. Always confirm requirements with the court before filing."**

### 2.5 Emergency page — `EmergencyHelp.tsx` (the most legally substantive static text)
- "If you are in danger right now, call 911."
- DVRO section: **"A DVRO can order someone to stay away from you, your home, your workplace, and your children. Filing is free. Courts can issue a temporary order the same day you file, before a hearing."** — "Forms used: DV-100 series. File before your county's ex parte cutoff (typically morning)." — links to https://selfhelp.courts.ca.gov/DV-restraining-order and the courts' DV-100 page — "This tool does not generate DVRO forms. Use the links above and your county self-help center for assistance."
- Ex parte custody section: **"If your child is in immediate danger, you can ask a judge for an emergency custody order without advance notice to the other parent. You must show an immediate risk of harm."** — "Forms used: FL-300 (Request for Order) + FL-303 (Declaration Re Notice)." — link to https://selfhelp.courts.ca.gov/child-custody
- National DV Hotline number, shelter directory link, and a "Quick Exit" button that redirects to Google.

*Our note:* this page summarizes emergency procedure in our own words alongside court links. Because the audience may include people in danger, we want it either approved as-is or rewritten to counsel's standard with priority.

### 2.6 Fact-gate correction messages — `app/services/fact_gate/`
- "A legal citation was removed because it was generated automatically and could not be verified. Do not cite legal authority you have not checked yourself."
- "This dollar amount doesn't match anything you entered — please fill in the correct figure."
- "This sentence reads like legal advice, which this tool cannot give — consider rewording it to state facts only."
- "The document says 'multiple occasions' — make sure this count is accurate before signing under penalty of perjury."

### 2.7 Court-source links already present (Wall 4 partial credit)
- selfhelp.courts.ca.gov (generic checklist; Terms draft; emergency page ×2), courts.ca.gov forms pages, county court local-rules pages (in the county JSON), California State Bar lawyer-referral (Terms draft), LawHelpCA + county bar referral (website footer).

## 3. What we are asking counsel to do with this corpus

1. **Approve, revise, or strike each category** (a per-item markup of rows 1–8 is fine; we will implement rewrites exactly).
2. **Tell us the anchoring standard:** is a citation/link to the court's own self-help page per statement required for the carve-out posture, or is attorney approval of our paraphrase sufficient (per our 2026-07-27 research the carve-out reads "written or approved by an attorney" — to be verified by counsel)?
3. **Define the re-approval process.** Our proposal: the approved corpus is the git snapshot of the files in §1 as of your sign-off date; any diff to those files goes to you for approval before deploy (they change rarely); county-data rows flip `verified=True` only per a verification procedure you approve. Tell us if that documentation trail is what you'd want to see.
4. **Rule on row 9.** Gameplan output is generated per-user and therefore cannot be pre-approved as published information — our reading is that it falls entirely outside the carve-out posture and must stand or fall on other grounds (or be removed). See document 02, red-flag 1, and Q6–Q7.

## 4. Known gaps (our own list, for completeness)

- Intake help text (§2.1) and notices (§2.2) are unanchored paraphrases — the core approval target.
- County data ships unverified behind a warning; verification procedure not yet defined.
- The glossary in `help_system.py` (~20 term definitions) is self-written; low volume, easy to approve or source.
- The 1-on-1 guided session has **no script or materials at all** — there is nothing to inventory, which is itself the problem (document 02, Wall 5; Q10).
- Privacy draft claims to verify during the privacy sign-off: "We never use your content — documents, intake answers, chat transcripts, or evidence — to train AI models" and "We never sell or share your personal information" (`PrivacyPolicy.tsx`) — we believe both are true as configured but want them checked against our LLM-provider and vendor terms before launch.
