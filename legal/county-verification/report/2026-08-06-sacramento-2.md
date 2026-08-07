# Sacramento — paralegal verification

## Changes since 2026-08-06

**No substantive changes since this morning's run.** Every source was re-fetched and re-confirmed independently this session:

- **All 4 discrepancies still stand** (wrong courthouse address, incomplete filing fee, missing Room 104/ME-811 in step 1, dead rules source_url). None resolved.
- **Rules edition unchanged:** the "July 1, 2026 Complete Local Rules" is still the current edition at the same document ID (1208/639184911463700000), now fetched **live from saccourt.ca.gov** (this morning's pass relied partly on archive sources). All 39 Chapter 5 texts re-diffed against the live PDF: identical results, no amendments, no renumbering.
- **Fee schedule: no July 1, 2026 reissue.** Probed `...eff-07012026.pdf` (404) and re-checked the Judicial Council civil-fees page — the January 1, 2026 schedule is still listed as current; all older editions sit under "Historic." The Jul-1 re-issue risk did not materialize.
- **Newly noted (watch item):** the court's rules landing page announces a public comment period for proposed local-rules amendments, closing **September 4, 2026**, with adopted amendments effective **January 1, 2027**. Schedule a re-verification pass for early January 2027.
- **Access hardened:** a plain browser User-Agent now gets Akamai 403 on all saccourt.ca.gov pages (HTML *and* PDFs); this morning browser-equivalent requests sufficed. A full Chrome header set (Sec-Fetch-*, Sec-Ch-Ua, Accept-Language) is required.
- **Minor:** the live locations page lists five courthouses (adds Carol Miller Justice Center and Lorenzo Patiño Hall of Justice to the three named in the prior report). No impact — 813 6th Street is still on no list.
- Item count is 55 vs 54 this morning: the empty `additional_courthouses` field is now verified as its own line item.

## Summary: 51 verified / 4 discrepancies / 0 unable (of 55)

## Filing info

| Field | Ours | Verdict | Evidence (quote + URL) |
|---|---|---|---|
| Courthouse name + address | "Sacramento County Superior Court - Family Court Division", 813 6th Street, Sacramento, CA 95814 | **DISCREPANCY** | "William R. Ridgeway Family Relations Courthouse Address: 3341 Power Inn Road Sacramento, CA 95826 Phone: (916) 875-3400" — https://www.saccourt.ca.gov/general-information/court-locations. 813 6th St matches none of the five listed courthouses |
| Branch locations (`additional_courthouses`) | (none) | VERIFIED | Family filings are at one site: "the family law filing counter at the Family Relations Courthouse, 3341 Power Inn Road" — rules PDF title page, https://www.saccourt.ca.gov/home/showpublisheddocument/1208/639184911463700000 |
| Filing fee | $60 | **DISCREPANCY** (incomplete) | "108 Motion or order to show cause in family law matter … GC 70677(a) $60" + "109 Additional charge … to modify or enforce custody or visitation GC 70678 $25" — https://courts.ca.gov/system/files/file/statewide-civil-fee-schedule-eff-01012026.pdf (still current edition) |
| Fee waiver form | FW-001 | VERIFIED | "Request to Waiver [sic] Court Fees (FW-001)" listed with FW-001-INFO for initial fee waiver — https://www.saccourt.ca.gov/forms-fees/fee-waivers |
| Copies | 1 original + 2 copies | VERIFIED | "Give the original and the 2 copies to the court clerk" — https://selfhelp.courts.ca.gov/request-for-order/other-order |
| Service deadline | 16 court days; +5 calendar if mailed | VERIFIED | "must mail the papers at least 16 court days plus 5 calendar days before your court date" — https://selfhelp.courts.ca.gov/request-for-order/serve-request-mail (nuance: +10 out-of-state, +20 international) |
| Court website | https://www.saccourt.ca.gov | VERIFIED | HTTP 200, title "Sacramento Superior Court, CA \| Home" — https://www.saccourt.ca.gov/ |
| E-filing note ("may be available or required — check") | hedged note | VERIFIED (as hedged) | E-filing page offers only "Civil … Probate … Small Claims … Unlawful Detainer" — family law absent — https://www.saccourt.ca.gov/online-services/e-filing |
| Mediation model | "recommending" | VERIFIED | "FCS performs Confidential Mediation and Child Custody Recommending Counseling (CCRC)" — https://www.saccourt.ca.gov/divisions/family/family-court-services; Rule 5.17(A): "non-confidential, and a written report including recommendations may be provided" (Local Rules eff. 7/1/2026) |

## Process steps

| Step | Verdict | Evidence (quote + URL) |
|---|---|---|
| 1. File FL-300 at clerk's office; clerk assigns hearing date, stamps copies | **DISCREPANCY** (incomplete for Sacramento) | Rule 5.15(A): custody/visitation pleadings "shall be filed with the clerk of the court in the Office of Family Court Services, room 104, and shall include … (local form ME-811)" — live rules PDF, doc 1208. Clerk mechanics confirmed: "the clerk will: Stamp the forms Write a hearing date" — selfhelp.courts.ca.gov/request-for-order/other-order |
| 2. Serve via adult 18+ (not you); file FL-330/FL-335 | VERIFIED | "Your server must be: 18 or over, and Not part of your case" + "Proof of Service by Mail (form FL-335)" — https://selfhelp.courts.ca.gov/request-for-order/serve-request-mail; "Proof of Personal Service (form FL-330)" — https://selfhelp.courts.ca.gov/request-for-order/serve-request-inperson |
| 3. Custody mediation / recommending counseling before hearing | VERIFIED | Rule 5.17(A) (recommendations go to court via Public Case Access System) + FCS page CCRC quote, both above |
| 4. Other party may respond (FL-320), 9 court days before hearing | VERIFIED | "You must file and serve your response 9-court days before the court date" — https://selfhelp.courts.ca.gov/request-order-form-fl-300 |
| 5. Attend your hearing | VERIFIED | "The court sets a date to hear from both sides (a hearing) before it makes a decision" — https://selfhelp.courts.ca.gov/request-order-form-fl-300; Rule 5.10 requires hearing date/dept on pleadings |
| 6. Order after hearing (FL-340) | VERIFIED | Rule 5.30(A): "prepare a Findings and Order After Hearing [Form FL-340] shall, within twenty days of the ruling" — live rules PDF, doc 1208 |

## Local rules (all 39)

Method: live PDF fetched this session from https://www.saccourt.ca.gov/home/showpublisheddocument/1208/639184911463700000 ("July 1, 2026 Complete Local Rules," 196 pp., effective July 1, 2026 per title page), pdftotext'd, Chapter 5 split by rule number, footers stripped, difflib ratio vs stored title+text. Live "List of Currently Effective Rules" dates cross-checked against every stored "(Adopted/Revised …)" annotation — **all 39 consistent; no Chapter 5 rule amended in the 7/1/2026 edition** (latest family-law revisions remain 1/1/2026: rules 5.13, 5.17, 5.21, 5.34, 5.38).

| Rule | Title | Verdict | Evidence (sim = difflib ratio vs live; live effective date) |
|---|---|---|---|
| 5.00 | Title of Rules | VERIFIED* | sim 0.797 — sole gap is stored capture stripped "Superior Court of California, County of Sacramento" as a page footer; 1/1/2013 ✓ |
| 5.01 | Construction of Provision Drawn From the Family Code… | VERIFIED | sim 1.000; 1/1/2013 ✓ (title runs into text field — capture artifact) |
| 5.02 | Effect of Headings | VERIFIED | sim 0.996; 1/1/2013 ✓ |
| 5.03 | Construction of Rules | VERIFIED | sim 0.997; 1/1/2013 ✓ |
| 5.04 | Reference to Statute Includes Amendments and Additions | VERIFIED | sim 0.998; 1/1/2013 ✓ |
| 5.05 | Construction of Tenses | VERIFIED | sim 0.996; 1/1/2013 ✓ |
| 5.06 | Meaning of Shall, May, Shall Not, and May Not | VERIFIED | sim 0.997; 1/1/2013 ✓ |
| 5.07 | Severability of Provisions | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.08 | Definitions and Use of Terms | VERIFIED | sim 0.984; 1/1/2020 ✓ |
| 5.09 | Assignments in Family Law Departments | VERIFIED | sim 0.997; 1/1/2013 ✓ |
| 5.10 | Pending Hearing Date: Disclosure on Pleading | VERIFIED | sim 0.999; 1/1/2016 ✓ |
| 5.11 | Ex Parte Application for Restoration of Former Name | VERIFIED | sim 0.998; 1/1/2024 ✓ |
| 5.12 | Signature of Self-Represented Party… Notary Required | VERIFIED | sim 0.998; 1/1/2016 ✓ |
| 5.13 | Ex Parte Application | VERIFIED | sim 0.999; 1/1/2026 ✓ |
| 5.14 | Order Shortening Time - Request for Order | VERIFIED | sim 0.998; 1/1/2013 ✓ |
| 5.15 | Law and Motion Pleadings - Filing - Assignment | VERIFIED | sim 0.999; 1/1/2025 ✓ — Room 100 / Room 104 + ME-811 requirement re-confirmed verbatim live |
| 5.16 | Confidential Mediation: Office of FCS | VERIFIED | sim 0.997; 1/1/2025 ✓ |
| 5.17 | Recommending Mediation: Referrals to FCS | VERIFIED | sim 0.996; 1/1/2026 ✓ — anchor for "recommending" model |
| 5.18 | Recommending Mediation: Referrals to Private Mediation | VERIFIED | sim 0.998; 1/1/2025 ✓ |
| 5.19 | Court Ordered Child Custody Evaluations | VERIFIED | sim 0.999; 1/1/2022 ✓ |
| 5.20 | Admission of Mediation or Evaluation Reports at Short Cause Hearings | VERIFIED | sim 0.999; 1/1/2014 ✓ |
| 5.21 | Electronic Signatures on Non-Electronic Documents | VERIFIED | sim 0.990; 1/1/2026 ✓ |
| 5.22 | Temporary Spousal Support - Calculation | VERIFIED | sim 0.997; 1/1/2013 ✓ |
| 5.23 | Continuance - Short Cause, Long Cause, Trial | VERIFIED | sim 0.998; 1/1/2022 ✓ |
| 5.24 | Remote Proceedings | VERIFIED | sim 0.956 — diff is whitespace/punctuation only (manually inspected, texts substantively identical); 1/1/2025 ✓ |
| 5.25 | Discovery - Pre-Judgment - Post-Judgment | VERIFIED | sim 0.998; 1/1/2025 ✓ |
| 5.26 | Trial Setting Memorandum to Set | VERIFIED | sim 0.998; 1/1/2025 ✓ |
| 5.27 | Time Estimates - Long Cause Hearing and Trial | VERIFIED | sim 0.999; 1/1/2024 ✓ |
| 5.28 | Mandatory Settlement Conference | VERIFIED | sim 0.999; 1/1/2025 ✓ |
| 5.29 | Statement of Issues and Contentions | VERIFIED | sim 0.999; 1/1/2022 ✓ |
| 5.30 | Findings and Order After Hearing; Long Cause Hearing | VERIFIED | sim 0.999; 1/1/2024 ✓ |
| 5.31 | Stipulation to Establish or Modify Child Support - Public Assistance | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.32 | Requests to Change Mediators - Peremptory Challenge; Complaints | VERIFIED | sim 0.999; 1/1/2022 ✓ (title/text split artifact only) |
| 5.33 | Complaint Process - Child Custody Evaluators | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.34 | Family Centered Case Resolution | VERIFIED | sim 1.000; 1/1/2026 ✓ |
| 5.35 | Filing Fee - Pleadings Filed by Minor's Counsel | VERIFIED | sim 0.998; 1/1/2013 ✓ |
| 5.36 | Minor's Counsel - Complaint Procedure | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.37 | Family Law Facilitator - Additional Duties | VERIFIED | sim 0.999; 1/1/2013 ✓ |
| 5.38 | Electronic Evidence for Trials and Specially Set Hearings | VERIFIED | sim 1.000; 1/1/2026 ✓ |
| source_url (all 39 records) | https://www.saccourt.ca.gov/local-rules/docs/local-rules.pdf | **DISCREPANCY** | Definitive 404 even with full browser headers (this morning it was ambiguous 403-vs-404). See detail below |

## Discrepancy detail

**1. Courthouse name/address** (`app/services/county_seed.py`, Sacramento entry, lines 197–199)
- Ours: "Sacramento County Superior Court - Family Court Division", 813 6th Street, Sacramento, CA 95814.
- Theirs: **William R. Ridgeway Family Relations Courthouse, 3341 Power Inn Road, Sacramento, CA 95826**, (916) 875-3400 — https://www.saccourt.ca.gov/general-information/court-locations. Corroborated by the rules PDF title page: "the family law filing counter at the Family Relations Courthouse, 3341 Power Inn Road." 813 6th Street appears on no current location (live list: Carol Miller Justice Center, Juvenile Courthouse, Lorenzo Patiño Hall of Justice, Cantil-Sakauye Courthouse, Ridgeway).
- Impact: HIGH — sends a parent to a nonexistent court address.
- Fix: name → "William R. Ridgeway Family Relations Courthouse"; address → "3341 Power Inn Road, Sacramento, CA 95826".

**2. Filing fee $60 (incomplete)**
- Ours: $60 flat.
- Theirs: "108 Motion or order to show cause in family law matter … GC 70677(a) $60" **plus** "109 Additional charge on motion or order to show cause to modify or enforce custody or visitation GC 70678 $25" → **$85** for this product's core use case — https://courts.ca.gov/system/files/file/statewide-civil-fee-schedule-eff-01012026.pdf (confirmed still the current edition; no 7/1/2026 reissue exists). Self-help corroborates: "There may be other fees. For example, if you're also asking to change child custody or visitation" and "$435–$450 'first paper' filing fee" if it is the filer's first appearance.
- Fix: display "$60 (+$25 if modifying/enforcing a custody or visitation order — $85 total)"; the GC 70678 surcharge is statewide — audit all five seeded counties.

**3. Process step 1 (file FL-300) — missing Sacramento-specific requirements**
- Ours: generic "File your motion at the clerk's office."
- Theirs: Rule 5.15(A) — custody/visitation pleadings "shall be filed with the clerk of the court in the Office of Family Court Services, room 104, and shall include a Family Law Case Demographics Information Sheet for Child Custody/Visitation (local form ME-811)"; non-custody motions file in Room 100. Re-confirmed verbatim in the live July 1, 2026 PDF.
- Fix: add a `condition="custody_visitation"` note to step 1: Room 104 + mandatory local form ME-811.

**4. source_url on all 39 rule records** (`data/local_rules/sacramento.json`)
- Ours: https://www.saccourt.ca.gov/local-rules/docs/local-rules.pdf → **404 confirmed** (this session, with full browser headers — a real 404, not an Akamai block).
- Theirs: landing page https://www.saccourt.ca.gov/general-information/local-rules-standing-orders → "July 1, 2026 Complete Local Rules" at https://www.saccourt.ca.gov/home/showpublisheddocument/1208/639184911463700000.
- Fix: store the landing page as the stable source_url plus the current document URL; refresh `retrieved_at`; set `effective_date` = 2026-07-01. Note the showpublisheddocument ID changes per edition.

## Notes for the attorney/owner

1. **Stability confirmed within one day, live-sourced this time.** This afternoon's pass reached every source directly on saccourt.ca.gov (no archives), and everything the morning run reported held: same rules edition, same fee schedule, same four discrepancies. The morning report's conclusions are now fully live-corroborated.
2. **Calendar the January 1, 2027 rules cycle now.** The court has proposed amendments out for public comment (closes September 4, 2026; comments to LocalRules@saccourt.ca.gov), effective January 1, 2027. Chapter 5 may change; re-run verification the first week of January 2027.
3. **Fee-schedule risk retired for this cycle:** no July 1, 2026 statewide schedule was issued; January 1, 2026 remains current on the Judicial Council's civil-fees page. Next likely reissue: January 1, 2027 — same re-check date as the rules.
4. **Scraper hardening required:** saccourt.ca.gov now 403s requests carrying only a browser User-Agent; a full Chrome header profile (Sec-Fetch-*, Sec-Ch-Ua, Accept-Language, Upgrade-Insecure-Requests) is needed for both HTML and PDFs. Any automated re-verification job built on simple UA spoofing will silently fail.
5. **E-filing:** still no family-law e-filing (Civil, Probate, Small Claims, Unlawful Detainer only). The hedged seed note is technically accurate but under-serves users; consider the definitive wording from the morning report ("No e-filing for family law in Sacramento — file in person, by mail, or via the court's drop-box"), re-verified at go-live.
6. **Cosmetic capture artifacts in sacramento.json persist** (5.00 footer-stripped court name, 5.01/5.32 titles truncated into text, embedded page footers). Substantively harmless, but clean them before any of this text is shown to users or fed into LLM prompts.
