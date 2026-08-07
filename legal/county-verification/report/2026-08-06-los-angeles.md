# Los Angeles — paralegal verification

Verified against live sources on 2026-08-06. Primary source: the court's current Chapter 5 PDF (fetched live, HTTP 200, no redirect), the court's own filing directories/orders, the Judicial Council 2026 fee schedule, and selfhelp.courts.ca.gov.

## Summary: 32 verified / 5 discrepancies / 0 unable (of 37 items)

## Filing info

| Item | Verdict | Evidence (quote + URL) |
|---|---|---|
| Courthouse address 111 N. Hill St (family law filed there) | VERIFIED | "CENTRAL … 111 NORTH HILL STREET, STANLEY MOSK COURTHOUSE, LOS ANGELES, CA 90012" — Family Law Departments Directory, https://www.lacourt.org/division/familylaw/pdf/CourtroomDirectory.pdf. Note: stored name omits "Stanley Mosk Courthouse" (see Notes). |
| $60 filing fee | **DISCREPANCY** | Base fee is $60, but custody modify/enforce adds $25 (→ $85). "Motion or order to show cause in family law matter … $60" + "Additional charge on motion … to modify or enforce custody or visitation … $25" — https://courts.ca.gov/system/files/file/statewide-civil-fee-schedule-eff-01012026.pdf (eff. 1/1/2026). Self-help: "Pay a $60 - $85 fee" — https://www.selfhelp.courts.ca.gov/request-for-order/custody-visitation |
| FW-001 fee waiver | VERIFIED | "Fill out Request to Waive Court Fees (form FW-001)" — https://selfhelp.courts.ca.gov/fee-waiver |
| 1 original + 2 copies | VERIFIED | "make 2 copies of the forms"; clerk will "Keep the original form and return the stamped copies" — https://www.selfhelp.courts.ca.gov/request-for-order/custody-visitation (statewide guidance; no LA-specific copy rule found) |
| Service deadline (16 court days; +5 calendar mail) | VERIFIED | "hand deliver the papers 16 court days before the court date"; "mail the papers at least 16 court days plus 5 calendar days before" — https://selfhelp.courts.ca.gov/request-for-order/serve-request-mail |
| Court website www.lacourt.org | **DISCREPANCY** | `www.lacourt.org` now returns HTTP 302 → `https://www.lacourt.ca.gov/` (verified via curl headers). Old domain still resolves, but canonical domain has migrated. |
| E-filing note (generic "may be available or required") | VERIFIED | Accurate as written. LA specifics: "will mandate electronic filing of all documents filed in Family Law cases by litigants represented by attorneys" (eff. 11/15/2021) and "self-represented litigants are exempt from mandatory electronic filing requirements" — General Order 2021-GEN-032-00, https://www.lacourt.org/division/efiling/pdf/2021-GEN-032-00FamilyLawEfiling091721.pdf |
| mediation_model = "confidential" | VERIFIED | LASC Local Rule 5.19(c)(1): "Mediation proceedings are confidential. What the parties say … may not be revealed to the judicial officer presiding over the case." — https://www.lacourt.ca.gov/courtrules/CurrentCourtRulesPDF/Chap5.pdf (live today) |

## Process steps

| Item | Verdict | Evidence (quote + URL) |
|---|---|---|
| 1. File FL-300; clerk assigns hearing date, stamps copies | VERIFIED | "The clerk will: Stamp the forms, Write a hearing date … Keep the original" — https://www.selfhelp.courts.ca.gov/request-for-order/custody-visitation |
| 2. Serve via adult non-party; file FL-330/FL-335 | VERIFIED | "Your server must be: 18 or over, and Not part of your case"; FL-335 (Proof of Service by Mail) — https://selfhelp.courts.ca.gov/request-for-order/serve-request-mail; FL-330 "Proof of Personal Service" — https://selfhelp.courts.ca.gov/jcc-form/FL-330 |
| 3. Custody mediation before hearing (confidential description) | VERIFIED | Rule 5.19(a): party seeking custody/visitation order "shall participate in mediation"; 5.19(c)(1) confirms confidentiality — https://www.lacourt.ca.gov/courtrules/CurrentCourtRulesPDF/Chap5.pdf; "You will have to go to mediation … before you see the judge" — selfhelp custody page |
| 4. FL-320 response, 9 court days before hearing | VERIFIED | "you must file and serve your response 9-court days before the court date" — https://selfhelp.courts.ca.gov/request-order-form-fl-300 |
| 5. Attend hearing, check department | VERIFIED | Rule 5.3(b)(1): RFO hearings "set at 8:30 a.m. on court days"; clerk "will set the matter in the assigned department" — Chap5.pdf |
| 6. Order after hearing (FL-340) | VERIFIED | Official title: "Findings and Order After Hearing (FL-340)" — https://selfhelp.courts.ca.gov/jcc-form/FL-340 |

## Local rules (all 23)

Source for every rule: https://www.lacourt.ca.gov/courtrules/CurrentCourtRulesPDF/Chap5.pdf — fetched live today, HTTP 200, no redirect. Footer: "Local Rules – Effective January 1, 2022." No Chapter 5 amendment since retrieved_at 2026-07-27. Rules 5.6–5.8 and 5.11 are RESERVED in the live PDF (correctly omitted from our data).

| Rule | Verdict | Evidence |
|---|---|---|
| 5.1 | VERIFIED | Title + text match; "(Rule 5.1 new and effective July 1, 2011)" |
| 5.2 | **DISCREPANCY** | 5.2 itself matches ("Family Law Case Cover Sheet, (FAM020)"), but stored `text` also contains the ENTIRE text of Rule 5.3, and there is no separate 5.3 record (see detail below) |
| 5.4 | VERIFIED | Title + text match; "amended and effective July 1, 2020" |
| 5.5 | VERIFIED | Lead-case guidelines match ("must be the lead case"); "amended and effective July 1, 2020" |
| 5.9 | VERIFIED | "all loan applications (whether or not the loan was granted)" present; eff. July 1, 2017 |
| 5.10 | VERIFIED | "guideline developed in Santa Clara County"; new and effective January 1, 2016 |
| 5.12 | VERIFIED | PACT/status-conference content matches; eff. May 17, 2013 |
| 5.13 | VERIFIED | "form number FAM 014" matches; eff. July 1, 2020 |
| 5.14 | VERIFIED | "'Unknown", "minimal" and "TBD" are not acceptable answers" matches; eff. July 1, 2020 |
| 5.15 | VERIFIED | "pre-marked and exchanged at least five court days prior" matches; eff. May 17, 2013 |
| 5.16 | VERIFIED | "Original and three copies of the judgment" matches; new and effective July 1, 2011 |
| 5.17 | **DISCREPANCY** | Text matches ("signature of the defaulting party must be notarized") but stored title reads "BY AF FIDAVIT" — PDF: "BY AFFIDAVIT" (extraction artifact) |
| 5.18 | VERIFIED | Fam. Code 2554 / CCP 1141.10 citations match; eff. May 17, 2013 |
| 5.19 | VERIFIED | Confidentiality, "Our Children First," modria.com ODR link all match; eff. January 1, 2022 |
| 5.20 | VERIFIED | "Form FL-326" qualifications declaration matches; eff. January 1, 2022 |
| 5.21 | VERIFIED | Fam. Code 3150 complaint procedure matches; new and effective July 1, 2011 |
| 5.22 | VERIFIED | FAM 172 forms, "must be filed in Department 2," Fam. Code 6750 match; eff. July 1, 2021 |
| 5.23 | VERIFIED | Fam. Code 10005(a) facilitator duties match; new and effective July 1, 2011 |
| 5.24 | VERIFIED | Title IV-D / "filed at the Stanley Mosk Courthouse" match; eff. January 1, 2022 |
| 5.25 | VERIFIED | Penal Code 11166.5(d), "Form H272" match; new and effective July 1, 2011 |
| 5.26 | VERIFIED | FAM 198 / FAM 199 forms match; eff. July 1, 2020 |
| 5.27 | **DISCREPANCY** | Text matches (FAM-104 cover sheet etc.) but stored title is truncated: "…PURSUANT" — PDF title continues "TO A GESTATIONAL SURROGACY (Fam. Code, §§7620 and 7960)" (the continuation sits in the text field) |
| 5.28 | VERIFIED | "Stipulation and Order … (FAM 200)" matches; new and effective July 1, 2020 |

## Discrepancy detail

1. **Filing fee ($60 flat)** — `county_seed.py` line 140 sets `"filing_fee_amount": 60` for all counties. Live: statewide schedule item 108 (GC 70677(a)) is $60, but item 109 (GC 70678) adds $25 "to modify or enforce custody or visitation" → $85 total; selfhelp says "$60 - $85"; LA's own e-filing document list charges $85 for "FL300 RFO Mod Custody/Visitation" ex parte and $60* (asterisked) for custody RFOs. Since this product's core use case is custody modification, many users will pay $85. Suggested fix: display "$60–$85" for LA (and likely all counties — GC 70678 is statewide), or add the $25 custody-mod add-on explicitly. Sources: https://courts.ca.gov/system/files/file/statewide-civil-fee-schedule-eff-01012026.pdf, https://www.lacourt.org/division/efiling/pdf/FL-efilingdocumentlist_0921.pdf

2. **court_website www.lacourt.org** — live: HTTP 302 → https://www.lacourt.ca.gov/. Suggested fix: update `court_website` to https://www.lacourt.ca.gov (old links still work, but the canonical domain changed; stored rule 5.2 text also references www.lacourt.org — that matches the PDF verbatim, so leave rule text alone).

3. **Rule 5.2 record contains Rule 5.3** — `los_angeles.json` entry for 5.2: the `text` field runs "…(Rule 5.2 … effective July 1,2020) 5.3 SESSION HOURS AND CALENDARING (a) Ex Parte Application…" through the end of 5.3. The live PDF has 5.3 as a distinct rule (ex parte windows, RFO calendaring, eff. November 2, 2020). Suggested fix: split into two records so a lookup by rule_number "5.3" succeeds; 5.3 is highly relevant to RFO users (hearing calendaring, ex parte timing).

4. **Rule 5.17 title** — stored "DEFAULT OR UNCONTESTED JUDGMENT BY AF FIDAVIT" vs PDF "…BY AFFIDAVIT". Cosmetic extraction artifact; fix the space.

5. **Rule 5.27 title truncated** — stored title ends at "PURSUANT"; PDF title: "FILING AND ESTABLISHMENT OF PARENT-CHILD RELATIONSHIP PURSUANT TO A GESTATIONAL SURROGACY (Fam. Code, §§7620 and 7960)". Move the continuation from the text field into the title.

## Notes for the attorney/owner

- **Stored source_url is current and live** — https://www.lacourt.ca.gov/courtrules/CurrentCourtRulesPDF/Chap5.pdf returned HTTP 200 with no redirect; every amendment date in our data matches the live PDF, and the footer still reads "Effective January 1, 2022." No re-scrape needed.
- **Courthouse name**: recommend renaming to "Stanley Mosk Courthouse (Central District) — Family Law" at 111 N. Hill St. The address is correct and family law IS filed there, but the stored name omits the courthouse name every LA filer will see on court documents. `additional_courthouses` is empty for LA; the court's directory lists family law departments in many districts (Van Nuys, Pomona, Torrance, Long Beach, etc.) — the stored note covers this, but populating a few major districts would help users.
- **E-filing copy could be sharpened for LA**: the generic note is accurate, but the verified rule is precise and user-favorable — represented parties MUST e-file (GO 2021-GEN-032-00, eff. 11/15/2021); self-represented litigants are exempt and may file on paper (drop box, mail, in person) or e-file voluntarily. Worth stating outright since our users are self-represented.
- **Personal-service edge case**: if FL-300 item 7 (temporary emergency orders) is checked, papers must be served personally, not by mail (FL-300-INFO). Our service text doesn't cover this; consider a conditional note.
- **Mediation**: LA's confidential model is confirmed by binding Local Rule 5.19, including the online ODR alternative (losangelescafam.modria.com) and the mandatory "Our Children First" orientation with a certificate filed before mediation — the orientation requirement isn't in our process steps and is an easy miss for a first-time filer.
- **Site reliability caveat**: lacourt.ca.gov HTML pages (family law directory, filing-fees page) returned 503/empty during this check; all verification above relies on the court's PDFs (served fine) and Judicial Council pages. The LA e-filing document list (rev. 9/21) and courtroom directory (rev. 4/4/22) are the versions the court currently serves.
