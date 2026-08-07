# Sacramento — paralegal verification (ARCHIVE-SOURCED: full pass)

## Summary: 50 verified / 4 discrepancies / 0 unable (of 54 items)

Live sources used: Local Rules PDF effective July 1, 2026 (196 pp., fetched and diffed rule-by-rule), saccourt.ca.gov (restructured site), courts.ca.gov statewide fee schedule eff. 1/1/2026, selfhelp.courts.ca.gov. Note: saccourt.ca.gov serves 403 to non-browser clients (Akamai); all pages verified with browser-equivalent requests.

## Filing info

| Item | Verdict | Evidence (quote + URL) |
|---|---|---|
| Courthouse name/address: "Family Court Division, 813 6th Street, Sacramento, CA 95814" | **DISCREPANCY** | Live: "William R. Ridgeway Family Relations Courthouse — 3341 Power Inn Road, Sacramento, CA 95826," phone (916) 875-3400 — https://www.saccourt.ca.gov/general-information/court-locations. 813 6th Street matches NO current Sacramento courthouse (only Ridgeway, Cantil-Sakauye 500 G St, Juvenile 9605 Kiefer Blvd). Rules PDF title page: "the family law filing counter at the Family Relations Courthouse, 3341 Power Inn Road" |
| Filing fee $60 | **DISCREPANCY** (incomplete) | Base fee verified: "108 Motion or order to show cause in family law matter … $60" — but "109 Additional charge on motion … to modify or enforce custody or visitation GC 70678 $25" → $85 for this app's core use case. Statewide Civil Fee Schedule eff. 1/1/2026, https://courts.ca.gov/system/files/file/statewide-civil-fee-schedule-eff-01012026.pdf |
| Fee waiver form FW-001 | VERIFIED | "Request to Waive Court Fees" (FW-001) + FW-001-INFO listed as the initial fee waiver forms — https://www.saccourt.ca.gov/forms-fees/fee-waivers |
| 1 original + 2 copies | VERIFIED | "give the original and the 2 copies to the court clerk" — https://selfhelp.courts.ca.gov/request-for-order/other-order (statewide official guidance; no contrary Sacramento rule found) |
| Service: 16 court days, +5 calendar if mailed | VERIFIED | Mail "at least 16 court days plus 5 calendar days before your court date" — https://selfhelp.courts.ca.gov/request-for-order/serve-request-mail (nuance: +10 out-of-state, +20 international) |
| Court website www.saccourt.ca.gov | VERIFIED | Live, HTTP 200 — https://www.saccourt.ca.gov/ |
| E-filing note ("may be available or required — check") | VERIFIED | Accurate as hedged. Live e-filing page offers e-filing for "Civil, Probate, Small Claims, Unlawful Detainer" only — family law is NOT an e-filing case type — https://www.saccourt.ca.gov/online-services/e-filing |
| mediation_model = "recommending" | VERIFIED | Rule 5.17(A): custody mediation "is non-confidential, and a written report including recommendations may be provided to the parties, counsel, and court" (Local Rules eff. 7/1/2026, p. 79); FCS page: "FCS performs Confidential Mediation and Child Custody Recommending Counseling (CCRC)" — https://www.saccourt.ca.gov/divisions/family/family-court-services |

## Process steps

| Item | Verdict | Evidence (quote + URL) |
|---|---|---|
| 1. File FL-300 at clerk's office | **DISCREPANCY** (incomplete for Sacramento) | Rule 5.15(A): custody/visitation pleadings "shall be filed with the clerk … Office of Family Court Services, room 104, and shall include … (local form ME-811)" — Local Rules eff. 7/1/2026, p. 78. Generic step omits Room 104 + mandatory local form ME-811 |
| 2. Serve (18+, not you); file FL-330/FL-335 | VERIFIED | Server must be "18 or over, and Not part of your case"; "Proof of Service by Mail (form FL-335)" — https://selfhelp.courts.ca.gov/request-for-order/serve-request-mail (FL-330 = personal service) |
| 3. Custody mediation/CCRC before hearing | VERIFIED | Rule 5.17 (recommending; report to judge absent agreement) + FCS page, as above. Description matches Sacramento's CCRC model |
| 4. FL-320 response, 9 court days before hearing | VERIFIED | "9-court days before the hearing to file and serve your response" — https://selfhelp.courts.ca.gov/request-order-form-fl-300 |
| 5. Attend hearing | VERIFIED | Self-help guide: you must attend the hearing to present your side — https://selfhelp.courts.ca.gov/request-order-form-fl-300; Rule 5.10 requires hearing date/dept on pleadings |
| 6. FL-340 order after hearing | VERIFIED | Rule 5.30(A): "prepare a Findings and Order After Hearing [Form FL-340] … within twenty days of the ruling" — Local Rules eff. 7/1/2026, p. 85 |

## Local rules (all 39)

Method: live PDF (https://www.saccourt.ca.gov/home/showpublisheddocument/1208/639184911463700000, "July 1, 2026 Complete Local Rules") converted with pdftotext; each stored rule diffed against the live rule after stripping page footers. "sim" = difflib ratio (1.000 = verbatim). Live "List of Currently Effective Rules" dates cross-checked against every stored "(Adopted/Revised …)" annotation — all consistent. **No Chapter 5 rule was amended in the 7/1/2026 edition** (latest family-law revisions are 1/1/2026), so the archive capture (retrieved 2026-07-27) is textually current. No rule renumbered or repealed.

| Rule | Verdict | Evidence |
|---|---|---|
| 5.00 Title of Rules | VERIFIED* | sim 0.797 — sole gap is a capture artifact: stored text dropped "Superior Court of California, County of Sacramento" (stripped as page footer). Live eff. date 1/1/2013 = stored |
| 5.01 Construction of Provision Drawn From the Family Code… | VERIFIED | sim 1.000; 1/1/2013 ✓ (title truncated into text field — capture artifact, substance intact) |
| 5.02 Effect of Headings | VERIFIED | sim 0.996; 1/1/2013 ✓ |
| 5.03 Construction of Rules | VERIFIED | sim 0.997; 1/1/2013 ✓ |
| 5.04 Reference to Statute Includes Amendments and Additions | VERIFIED | sim 0.998; 1/1/2013 ✓ |
| 5.05 Construction of Tenses | VERIFIED | sim 0.992; 1/1/2013 ✓ |
| 5.06 Meaning of Shall, May, Shall Not, and May Not | VERIFIED | sim 0.997; 1/1/2013 ✓ |
| 5.07 Severability of Provisions | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.08 Definitions and Use of Terms | VERIFIED | sim 0.983; live date 1/1/2020 = stored "Revised 1/1/2020" ✓ |
| 5.09 Assignments in Family Law Departments | VERIFIED | sim 0.997; 1/1/2013 ✓ |
| 5.10 Pending Hearing Date: Disclosure on Pleading | VERIFIED | sim 0.999; 1/1/2016 ✓ |
| 5.11 Ex Parte Application for Restoration of Former Name | VERIFIED | sim 0.998; 1/1/2024 ✓ |
| 5.12 Signature of Self-Represented Party… Notary Required | VERIFIED | sim 0.998; 1/1/2016 ✓ |
| 5.13 Ex Parte Application | VERIFIED | sim 0.999; live 1/1/2026 = stored "Revised … 1/1/2026" ✓ |
| 5.14 Order Shortening Time - Request for Order | VERIFIED | sim 0.998; 1/1/2013 ✓ |
| 5.15 Law and Motion Pleadings - Filing - Assignment | VERIFIED | sim 0.999; 1/1/2025 ✓ (Room 100 / Room 104 + ME-811 requirement confirmed live) |
| 5.16 Confidential Mediation: Office of FCS | VERIFIED | sim 0.995; 1/1/2025 ✓ |
| 5.17 Recommending Mediation: Referrals to FCS | VERIFIED | sim 0.996; 1/1/2026 ✓ — anchor for "recommending" model |
| 5.18 Recommending Mediation: Referrals to Private Mediation | VERIFIED | sim 0.998; 1/1/2025 ✓ |
| 5.19 Court Ordered Child Custody Evaluations | VERIFIED | sim 0.999; 1/1/2022 ✓ |
| 5.20 Admission of Mediation or Evaluation Reports at Short Cause Hearings | VERIFIED | sim 0.999; 1/1/2014 ✓ |
| 5.21 Electronic Signatures on Non-Electronic Documents | VERIFIED | sim 0.990; 1/1/2026 ✓ |
| 5.22 Temporary Spousal Support - Calculation | VERIFIED | sim 0.997; 1/1/2013 ✓ |
| 5.23 Continuance - Short Cause, Long Cause, Trial | VERIFIED | sim 0.998; 1/1/2022 ✓ |
| 5.24 Remote Proceedings | VERIFIED | sim 0.956 (whitespace only); 1/1/2025 ✓ |
| 5.25 Discovery - Pre-Judgment - Post-Judgment | VERIFIED | sim 0.998; 1/1/2025 ✓ |
| 5.26 Trial Setting Memorandum to Set | VERIFIED | sim 0.998; 1/1/2025 ✓ |
| 5.27 Time Estimates - Long Cause Hearing and Trial | VERIFIED | sim 0.999; 1/1/2024 ✓ |
| 5.28 Mandatory Settlement Conference | VERIFIED | sim 0.999; 1/1/2025 ✓ |
| 5.29 Statement of Issues and Contentions | VERIFIED | sim 0.999; 1/1/2022 ✓ |
| 5.30 Preparation and Submission of Findings and Order After Hearing | VERIFIED | sim 0.999; 1/1/2024 ✓ |
| 5.31 Stipulation to Establish or Modify Child Support - Public Assistance | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.32 Requests to Change Mediators - Peremptory Challenge; Complaints | VERIFIED | sim 0.999; 1/1/2022 ✓ (title/text split artifact only) |
| 5.33 Complaint Process - Child Custody Evaluators | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.34 Family Centered Case Resolution | VERIFIED | sim 1.000; 1/1/2026 ✓ |
| 5.35 Filing Fee - Pleadings Filed by Minor's Counsel | VERIFIED | sim 0.998; 1/1/2013 ✓ |
| 5.36 Minor's Counsel - Complaint Procedure | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.37 Family Law Facilitator - Additional Duties | VERIFIED | sim 0.998; 1/1/2013 ✓ |
| 5.38 Electronic Evidence for Trials and Specially Set Hearings | VERIFIED | sim 0.915 (stored trailing footer "87" only); 1/1/2026 ✓ |
| source_url (all 39 records) | **DISCREPANCY** | Stored URL 404s — see below |

## Discrepancy detail

**1. Courthouse name/address (county_seed.py, Sacramento entry)**
- Stored: "Sacramento County Superior Court - Family Court Division", 813 6th Street, Sacramento, CA 95814
- Live: **William R. Ridgeway Family Relations Courthouse, 3341 Power Inn Road, Sacramento, CA 95826**, (916) 875-3400 — https://www.saccourt.ca.gov/general-information/court-locations. Also confirmed by the rules PDF title page and the Self-Help Center page ("third floor of the William R. Ridgeway … Courthouse").
- Impact: **HIGH — a parent following our data would go to the wrong building.** 813 6th Street is not any current Sacramento courthouse.
- Fix: update name to "William R. Ridgeway Family Relations Courthouse" and address to "3341 Power Inn Road, Sacramento, CA 95826".

**2. Filing fee (seed default $60)**
- Stored: $60 flat.
- Live: $60 (item 108, GC 70677(a)) **plus $25 (item 109, GC 70678) when the motion modifies or enforces custody or visitation → $85** for most motions this product generates. A first-paper fee ($435–450) applies instead if it is the filer's first appearance. Source: Statewide Civil Fee Schedule eff. 1/1/2026, https://courts.ca.gov/system/files/file/statewide-civil-fee-schedule-eff-01012026.pdf. (Sacramento's own fee-schedule PDF at /fees/docs/fee-schedule.pdf is gone — 404.)
- Fix: display "$60 (+$25 if modifying/enforcing a custody or visitation order — $85 total)"; keep existing disclaimer. This likely affects all five seeded counties (the $25 is a statewide statute).

**3. Process step 1 (file FL-300)**
- Stored: generic "File your motion at the clerk's office."
- Live: Rule 5.15(A) — custody/visitation RFOs must be filed with the clerk **in the Office of Family Court Services, Room 104**, and **must include local form ME-811** (Family Law Case Demographics Information Sheet); non-custody motions file in Room 100.
- Fix: add a Sacramento condition="custody_visitation" note for Room 104 + ME-811 (form downloadable from https://www.saccourt.ca.gov/forms-fees/-folder-31-637).

**4. source_url on all 39 rule records**
- Stored: https://www.saccourt.ca.gov/local-rules/docs/local-rules.pdf → **404** (site restructure; also returns 403 to non-browser user agents).
- Live: landing page https://www.saccourt.ca.gov/general-information/local-rules-standing-orders → "July 1, 2026 Complete Local Rules" at https://www.saccourt.ca.gov/home/showpublisheddocument/1208/639184911463700000.
- Fix: update source_url (prefer storing the landing page + document URL; the showpublisheddocument ID may change each edition), refresh retrieved_at, set effective_date = 2026-07-01 edition.

## Notes for the attorney/owner

1. **The archive gamble mostly paid off on rule text — but not on filing logistics.** All 39 archived rule texts are verbatim-current against the July 1, 2026 edition (Chapter 5 had no 7/1/2026 amendments), yet the seed's courthouse address is a wrong building and the fee understates the real cost of a custody-modification RFO. The user-facing harm was in county_seed.py, not the rules JSON.
2. **$25 GC 70678 surcharge is statewide** — audit the other four counties' fee display, not just Sacramento.
3. **E-filing:** Sacramento offers e-filing for Civil/Probate/Small Claims/UD only; family law is paper/drop-box (Rules 5.13, 5.26 reference the drop-box). Consider replacing the hedged efiling_note with a definitive "No e-filing for family law in Sacramento — file in person, by mail, or via the court's drop-box" (re-verify at go-live).
4. **Mediation model "recommending" is confirmed** (Rule 5.17), with one nuance worth a sentence in the UI: parties may jointly opt into confidential mediation by petition (Rule 5.16), and reports are delivered via the Public Case Access System.
5. **Capture artifacts to clean in sacramento.json:** 5.00 (court name stripped mid-sentence), 5.01/5.32 (titles truncated into text field), stray page footers ("Superior Court of California, County of Sacramento NN") embedded in several texts. Cosmetic, but they'd look broken if ever shown verbatim to a user or an LLM prompt.
6. **Site scraping caveat:** saccourt.ca.gov blocks non-browser clients (Akamai 403) and legacy .aspx URLs are dead. Any automated re-verification job needs browser-like headers and the new URL scheme.
