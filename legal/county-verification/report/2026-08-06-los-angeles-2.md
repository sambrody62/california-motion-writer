# Los Angeles — paralegal verification

Verified against live sources on 2026-08-06 (second pass; all sources independently re-fetched this session, none copied from the prior report).

## Changes since 2026-08-06

**No substantive changes since this morning's run.** All five prior discrepancies persist unresolved; no new ones found; no source rot.

- **Fee schedule**: still the Jan 1, 2026 edition. The Judicial Council civil-fees page lists "Statewide Civil Fee Schedule (Effective January 1, 2026)" as current, with zero references to a July 2026 re-issue; a guessed `...eff-07012026.pdf` URL returns 404. Items 108/109 unchanged.
- **Rules PDF**: Chap5.pdf fetched HTTP 200, no redirect; footer still "Local Rules – Effective January 1, 2022"; every amendment date matches this morning's report and our stored data. No amendments.
- **Domain**: `www.lacourt.org` still returns HTTP 302 → `https://www.lacourt.ca.gov/` (confirmed via response headers). Old-domain PDF paths (courtroom directory, e-filing order, fee document list) still serve HTTP 200.
- **Reporting-only difference**: branch locations (`additional_courthouses`) now gets its own table row instead of a notes mention, so the item count is 38 vs. 37. Not a data change.

## Summary: 33 verified / 5 discrepancies / 0 unable (of 38)

## Filing info

| Field | Ours | Verdict | Evidence (quote + URL) |
|---|---|---|---|
| Courthouse name/address | "Los Angeles Superior Court - Family Court Division", 111 North Hill Street, Los Angeles, CA 90012 | VERIFIED (address; name incomplete — see Notes) | "CENTRAL … 111 NORTH HILL STREET, STANLEY MOSK COURTHOUSE, LOS ANGELES, CA 90012" — https://www.lacourt.org/division/familylaw/pdf/CourtroomDirectory.pdf (Revised 4/4/22) |
| Branch locations | `additional_courthouses` = empty; local_rules_note warns "multiple family law courthouses — confirm which courthouse serves your case" | VERIFIED (warning is accurate; list intentionally empty) | Directory lists 11 more family-law districts: "EAST DISTRICT … NORTH … NORTHWEST … SOUTH CENTRAL … WEST DISTRICT" — same URL |
| Filing fee | $60 flat | **DISCREPANCY** | "Motion or order to show cause in family law matter … $60" (item 108, GC 70677(a)) + "Additional charge … to modify or enforce custody or visitation $25" (item 109, GC 70678) — https://courts.ca.gov/system/files/file/statewide-civil-fee-schedule-eff-01012026.pdf. Self-help: "Pay a $60 - $85 fee" — https://www.selfhelp.courts.ca.gov/request-for-order/custody-visitation |
| Fee waiver form FW-001 | FW-001 | VERIFIED | "Fill out Request to Waive Court Fees (form FW-001)" — https://selfhelp.courts.ca.gov/fee-waiver |
| Copies: 1 original + 2 | original + 2 copies | VERIFIED | "make 2 copies of the forms"; "Give the original and the 2 copies to the court clerk" — https://www.selfhelp.courts.ca.gov/request-for-order/custody-visitation |
| Service deadline | 16 court days; +5 calendar if by mail | VERIFIED | "mail the papers at least 16 court days plus 5 calendar days before your court date"; "hand deliver the papers 16 court days before" — https://selfhelp.courts.ca.gov/request-for-order/serve-request-mail |
| Court website | https://www.lacourt.org | **DISCREPANCY** | Live: `HTTP/2 302 … location: https://www.lacourt.ca.gov/` (curl headers, this session). Old domain resolves but canonical domain is lacourt.ca.gov |
| E-filing status | Generic "may be available or required — check court website" | VERIFIED (accurate but undersells SRL exemption) | "will mandate electronic filing of all documents filed in Family Law cases by litigants represented by attorneys" (eff. 11/15/2021); "self-represented litigants are exempt" — https://www.lacourt.org/division/efiling/pdf/2021-GEN-032-00FamilyLawEfiling091721.pdf |
| Mediation model: "confidential" | confidential | VERIFIED | Rule 5.19(c)(1): "Mediation proceedings are confidential. What the parties say … may not be revealed to the judicial officer" — https://www.lacourt.ca.gov/courtrules/CurrentCourtRulesPDF/Chap5.pdf |

## Process steps

| Step | Verdict | Evidence (quote + URL) |
|---|---|---|
| 1. File FL-300; clerk assigns hearing date, stamps copies | VERIFIED | "The clerk will: Stamp the forms Write a hearing date on the Request for Order form Keep the original" — https://www.selfhelp.courts.ca.gov/request-for-order/custody-visitation |
| 2. Serve via adult non-party; file FL-330/FL-335 | VERIFIED | "Your server must be: 18 or over, and Not part of your case"; "Proof of Service by Mail (form FL-335)" — https://selfhelp.courts.ca.gov/request-for-order/serve-request-mail; FL-330 = "Proof of Personal Service" — https://selfhelp.courts.ca.gov/jcc-form/FL-330 |
| 3. Custody mediation before hearing (confidential description) | VERIFIED | Rule 5.19(a): party seeking custody/visitation order "shall participate in mediation" — Chap5.pdf; "You will have to go to mediation … before you see the judge" — self-help custody page |
| 4. FL-320 response, 9 court days before hearing | VERIFIED | "You must file and serve your response 9-court days before the court date" — https://selfhelp.courts.ca.gov/request-order-form-fl-300 |
| 5. Attend hearing, check department | VERIFIED | Rule 5.3(b)(1): RFO hearings "set at 8:30 a.m. on court days"; "the filing clerk will set the matter in the assigned department" — Chap5.pdf |
| 6. Order after hearing (FL-340) | VERIFIED | Official title "Findings and Order After Hearing" — https://selfhelp.courts.ca.gov/jcc-form/FL-340 |

## Local rules (all 23 stored)

Source for every rule: https://www.lacourt.ca.gov/courtrules/CurrentCourtRulesPDF/Chap5.pdf — fetched live this session, HTTP 200, no redirect. Footer: "Local Rules – Effective January 1, 2022." All amendment lines in the live PDF match our stored text exactly. Rules 5.6, 5.7, 5.8, 5.11 are RESERVED/repealed in the live PDF (correctly absent from our data).

| Rule | Title | Verdict | Evidence |
|---|---|---|---|
| 5.1 | Applicability of Rules; Sanctions | VERIFIED | "(Rule 5.1 new and effective July 1, 2011)"; CCP 575.2 sanctions text matches |
| 5.2 | Cover Sheet | **DISCREPANCY** | 5.2 itself matches ("Family Law Case Cover Sheet, (FAM020)") but stored text still contains ALL of Rule 5.3 with no separate 5.3 record |
| 5.4 | Family Law Division Related Cases | VERIFIED | "amended and effective July 1, 2020"; CRC 3.300(a)-(b) notice text matches |
| 5.5 | Transfer of Related Family Law Cases | VERIFIED | "must be the lead case" guidelines match; eff. July 1, 2020 |
| 5.9 | Financial Declarations | VERIFIED | "all loan applications (whether or not the loan was granted)" present; eff. July 1, 2017 |
| 5.10 | Temporary Spousal Support | VERIFIED | "guideline developed in Santa Clara County"; new and effective January 1, 2016 |
| 5.12 | Family-Centered Case Resolution | VERIFIED | PACT/status-conference content matches; eff. May 17, 2013 |
| 5.13 | Trial Setting | VERIFIED | "form number FAM 014" matches; eff. July 1, 2020 |
| 5.14 | Trial Readiness, Settlement Conferences | VERIFIED | "'Unknown', 'minimal' and 'TBD' are not acceptable answers" matches; eff. July 1, 2020 |
| 5.15 | Trial | VERIFIED | "pre-marked and exchanged at least five court days prior" matches; eff. May 17, 2013 |
| 5.16 | Judgment Procedure | VERIFIED | "Original and three copies of the judgment" matches; new and effective July 1, 2011 |
| 5.17 | Default or Uncontested Judgment by Affidavit | **DISCREPANCY** | Live PDF (line and TOC): "DEFAULT OR UNCONTESTED JUDGMENT BY AFFIDAVIT"; ours stores "BY AF FIDAVIT" (extraction artifact) |
| 5.18 | ADR of Non-Custody Disputes | VERIFIED | Fam. Code 2554 / CCP 1141.10 citations match; eff. May 17, 2013 |
| 5.19 | Family Court Services | VERIFIED | Confidentiality, "Our Children First", "https://losangelescafam.modria.com/" all present live; eff. January 1, 2022 |
| 5.20 | Private Child Custody Evaluations | VERIFIED | "(Form FL-326)" qualifications declaration matches; eff. January 1, 2022 |
| 5.21 | Complaints Regarding Minor's Counsel | VERIFIED | Fam. Code 3150 procedure matches; new and effective July 1, 2011 |
| 5.22 | Minor's Contract Procedure | VERIFIED | FAM 172 forms, Department 2, Fam. Code 6750 match; eff. July 1, 2021 |
| 5.23 | Duties of Family Law Facilitator | VERIFIED | Fam. Code 10005(a) duties match; new and effective July 1, 2011 |
| 5.24 | Parentage, Child and Spousal Support | VERIFIED | "filed at the Stanley Mosk Courthouse" Title IV-D text matches; eff. January 1, 2022 |
| 5.25 | Supervised Visitation Provider Declaration | VERIFIED | Penal Code 11166.5(d), "Form H272" match; new and effective July 1, 2011 |
| 5.26 | Collaborative Law Process | VERIFIED | FAM 198 / FAM 199 forms match; eff. July 1, 2020 |
| 5.27 | Parent-Child Relationship / Gestational Surrogacy | **DISCREPANCY** | Live title: "…PURSUANT TO A GESTATIONAL SURROGACY (Fam. Code, §§7620 and 7960)"; ours truncates at "PURSUANT" with the continuation stuck in the text field |
| 5.28 | Privately Compensated Temporary Judge | VERIFIED | "(FAM 200)" stipulation form matches; new and effective July 1, 2020 |

## Discrepancy detail

1. **Filing fee $60 flat** (`county_seed.py` line 140, `"filing_fee_amount": 60`, applied to all counties). Live Jan 1, 2026 statewide schedule: item 108 (GC 70677(a)) $60 + item 109 (GC 70678) $25 "to modify or enforce custody or visitation" → $85 for this product's core use case. Corroborated three ways this session: self-help "Pay a $60 - $85 fee"; LA's own document list "RFO/MTN – Custody, Visitation FL-300 $60*" and "Ex Parte – FL300 RFO Mod Custody/Visitation $85" (https://www.lacourt.org/division/efiling/pdf/FL-efilingdocumentlist_0921.pdf). Fix: display "$60–$85" or add the GC 70678 $25 add-on explicitly (statewide, so applies to every county). Also note first-appearance filers pay a first-paper fee instead — self-help currently phrases it "$430-$450" (schedule items 97/101: $435*).
2. **court_website https://www.lacourt.org** — live 302 → https://www.lacourt.ca.gov/. Fix: update `court_website` (seed line 174). Leave rule 5.2/5.19 text alone — "www.lacourt.org" there matches the live PDF verbatim.
3. **Rule 5.2 record swallows Rule 5.3** — stored 5.2 text runs through all of "5.3 SESSION HOURS AND CALENDARING" (eff. November 2, 2020, confirmed live); no standalone 5.3 record, so a lookup by rule_number "5.3" fails. 5.3 governs RFO calendaring and ex parte timing — directly relevant to our users. Fix: split into two records.
4. **Rule 5.17 title artifact** — "AF FIDAVIT" → "AFFIDAVIT".
5. **Rule 5.27 title truncated** — move "TO A GESTATIONAL SURROGACY (Fam. Code, §§7620 and 7960)" from text into title.

## Notes for the attorney/owner

- **Data files unchanged since the morning run; all five fixes remain open.** Seed: `/Users/sambrody/california motion writer/app/services/county_seed.py`; rules: `/Users/sambrody/california motion writer/data/local_rules/los_angeles.json`. Note the seed only inserts missing counties — if LA is already in the DB, fixes must also be applied to the live row, not just the seed.
- **Fee-schedule watch can stand down until Jan 1, 2027**: the July 1, 2026 cycle produced no new statewide civil fee schedule (official list still shows the Jan 1, 2026 edition as current at https://courts.ca.gov/news-reference/reports-publications/civil-fees).
- **Courthouse name**: recommend "Stanley Mosk Courthouse (Central District) — Family Law". Address is correct and family law is filed there, but every court document a filer sees will say "Stanley Mosk Courthouse." The live directory (Revised 4/4/22) lists family-law departments in 11 other districts (East/Pomona, North/Lancaster, North Valley/Chatsworth, Northeast/Pasadena, Northwest/Van Nuys, South Central/Compton, South/Long Beach, Southeast/Norwalk, Southwest/Torrance, West/Santa Monica) — populating `additional_courthouses` with the majors would help; the stored warning note is accurate in the meantime.
- **E-filing copy for LA can be sharpened, user-favorably**: represented parties MUST e-file (GO 2021-GEN-032-00, eff. 11/15/2021); self-represented litigants are exempt under CRC 2.253(b)(2) and may file on paper or e-file voluntarily. Our users are self-represented — worth saying outright instead of the generic hedge.
- **Mediation**: confidential model re-confirmed from the live binding rule (5.19(c)(1)); no nulling needed. The mandatory "Our Children First" orientation (certificate filed with the clerk before mediation) and the Modria ODR alternative are still not in our process steps — easy miss for a first-time filer.
- **Personal-service edge case** stands: FL-300 with emergency orders requires personal service, not mail; our service text doesn't cover this conditional.
- **Access pattern held**: court PDFs on both domains fetch cleanly; all lacourt HTML remains unreliable for non-browser clients. Verification above rests entirely on court PDFs, the Judicial Council fee schedule, and selfhelp.courts.ca.gov.
