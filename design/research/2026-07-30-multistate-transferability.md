# Multi-State Transferability Research

**Date:** 2026-07-30
**Question:** Is what we built for California transferable to other states — specifically Maryland and New York?
**Short answer:** The legal substance transfers well. The code does not, because the code has no state dimension. And the two candidate states have opposite market conditions.

---

## 1. Verdict on the premise

The intuition that CA / MD / NY "work more or less the same way" is **right about procedure and wrong about product**.

What genuinely is near-uniform across all three:

- **Custody jurisdiction** — UCCJEA is adopted in all three. The 6-month home-state rule the app already explains ([app/services/help_system.py:121](../../app/services/help_system.py)) is correct in MD and NY unchanged.
- **Interstate support** — UIFSA, uniform.
- **Child support math model** — all three are *income shares* states. The structure (both parents' income → combined obligation → pro-rata split, adjusted for overnights) is the same; the guideline tables and add-on rules differ.
- **The document's rhetorical shape** — caption, sworn factual declaration, requested relief, supporting evidence, proof of service. Identical skeleton.
- **Best-interest analysis** — same *concept*, different *authority*. CA codifies it (Fam. Code § 3011); MD and NY derive it from case law (MD: *Taylor v. Taylor*, *Montgomery Cty. v. Sanders*; NY: *Eschbach v. Eschbach*). The factors substantially overlap.

What is not uniform, and matters more than expected:

- **Which court**, and therefore which forms. MD custody/support is Circuit Court. NY splits: Family Court for custody/visitation/support between unmarried or post-judgment parties, Supreme Court for matrimonial. A NY product has to route the user before it can pick a form.
- **Deadlines.** CA: 16 court days notice, 9 court days to respond. MD: 30 days to respond to an initial filing served in-state, 60 out-of-state, 90 abroad; 15 days to respond to a *motion* under Md. Rule 2-311. None of these numbers survive the port.
- **Service.** MD forbids self-service and certified mail by the filing party for initial/reopening papers — sheriff, private process, or certified-mail-restricted-delivery by a third party, with form CC-DR-055 or CC-DR-056. That's stricter than CA's regime.
- **Fee waiver.** CA FW-001 → MD CC-DC-089 (and CC-DC-090 for final open costs).

---

## 2. Maryland

**Motion practice is form-based for our exact user.** Maryland publishes the CC-DR series and instructs: *"Use the CC-DR and CC-GN Forms if you do not have a lawyer and need to file papers for family law cases"* (CC-DRIN, Rev. 07/2026). These are court-approved fillable AcroForm PDFs, structurally very close to CA's Judicial Council forms — caption block, party blocks, checkboxes, statutory hook printed on the face.

Relevant forms:

| Purpose | Maryland | California analogue |
|---|---|---|
| Modify custody / visitation | **CC-DR-007** (cites Fam. Law Art. § 1-201) | FL-300 |
| Modify child support | **CC-DR-006** | FL-300 + FL-150 |
| Answer to complaint/petition/motion | **CC-DR-050** | FL-320 |
| Case information report (required attachment) | **CC-DCM-001** | — |
| Affidavit of service | CC-DR-055 / CC-DR-056 | FL-330 / FL-335 |
| Contempt | CC-DR-112 | FL-410 / FL-411 |
| Fee waiver | CC-DC-089 | FW-001 |
| Parenting plan tool | CC-DR-109 (+ CC-DRIN-109) | FL-311 |

**Important nuance:** these forms are *approved and expected for self-represented litigants*, not compelled by rule for everyone. Represented parties plead in prose under **Md. Rule 2-311**, which requires grounds stated with particularity, supporting authorities, an affidavit for any fact outside the record, an explicit "Request for Hearing" heading if a hearing is wanted, and (by local practice) an unsigned proposed order. This is good news: it means the LLM-drafted-prose half of the product has a legitimate home in Maryland that it doesn't really have in California, where FL-300 boxes dominate.

**No numbered pleading paper.** Not a Maryland concept.

**MDEC** is the statewide e-filing system; Guide & File explicitly offers e-filing through it, with the warning that once you register to e-file you must e-file everything thereafter.

### The Maryland market gap — this is the finding

Maryland's free **Guide & File** guided-interview tool currently covers:

- CC-DR-001 establish child support
- CC-DR-004 complaint for custody
- **CC-DR-006 modify child support**
- CC-DR-020 absolute divorce
- CC-DR-050 answer
- CC-DR-112 contempt
- DV protective orders, expungement, peace orders

**CC-DR-007 — modify custody / visitation — is not in Guide & File.** Neither is any post-judgment custody enforcement path beyond generic contempt. That is precisely the product's center of gravity. The state gives away establishment and support modification and leaves the contested custody-modification user with a blank fillable PDF and a "consider hiring an attorney" note.

---

## 3. New York

**Also form-driven, more than expected.** NY Family Court runs on numbered statewide OCA forms, not free-form motions:

- **GF-17** — Petition for Custody and/or Visitation
- **GF-40** — petition to change an existing order
- **GF-41** — petition to enforce an order that is being violated
- **Form 4-11** — Support petition for modification; **4-11b** affidavit in support
- Form 4-1 / support petition series under F.C.A. §§ 413, 416, 424, 425

So the FL-300-style "fill the official form" model ports to NY Family Court conceptually intact. Supreme Court matrimonial practice is different (Notice of Motion or Order to Show Cause + affidavit, RJI, Statement of Net Worth), but that's not where our user is for a post-judgment custody fight.

### The New York market problem

New York's **DIY Forms** program (Office for Justice Initiatives / CourtHelp, with LawHelpNY) already provides free interactive question-and-answer document assembly for:

- **Custody/Visitation Modification** — "if there is a change in circumstances and the order has to be changed"
- **Custody/Visitation Enforcement** — "if the custody or visitation order is not being followed"
- **Support** establishment

That is our product's three core jobs, free, state-operated, promoted through courthouse help centers and public libraries. Note also that NYS DIY Forms restrict use to unrepresented litigants and legal-services staff and **prohibit commercial use** — meaning we could not wrap or resell it, only compete with it.

Entering New York means charging $499 for something the court hands out for free at the clerk's window. The differentiator would have to be the parts DIY doesn't do: evidence ingestion and exhibit assembly, LLM-drafted narrative, violation tracking.

### Correction: California is not an uncontested market either

Do not read the above as "MD/NY have free competition and CA doesn't." Three tiers need separating:

1. **Blank fillable PDFs + instruction sheets.** Universal — CA publishes FL-300 with FL-300-INFO, plus county filing guides. Never was a competitive threat.
2. **Guided interviews that fill the form.** The real competitor. **California has these too** — the Judiciary runs *Odyssey Guide & File* (the same Tyler product Maryland uses) and *LawHelp Interactive* (the same Pro Bono Net platform behind New York's DIY Forms), surfaced by Alameda, Orange, Santa Clara, Sonoma, and Imperial among others.
3. **Narrative drafting from a parent's facts, evidence ingestion, exhibit assembly, fact-gating.** No state tool in any of the three does this. Identical gap everywhere.

So the expansion variable is not *whether* a state has a guided tool — it is whether that tool covers **our specific motion, statewide**:

| | Guided tool | Covers custody modification? |
|---|---|---|
| California | Guide & File + LHI, **deployed county-by-county** | Fragmented — varies by court |
| Maryland | Guide & File, statewide | **No** — CC-DR-007 absent |
| New York | DIY Forms, statewide | **Yes** — modification and enforcement |

New York is the only one of the three where the state does our exact job statewide for free. Maryland resembles California's fragmented-coverage condition; New York does not. That preserves the MD-before-NY ranking on a sharper basis.

**Unverified:** which specific California courts expose FL-300 through Guide & File versus only small claims / name change / fee waiver. Tyler deployments are per-court. "Fragmented" is an inference, not a measured finding — close this before relying on it.

---

## 4. What the codebase would actually cost

From the full-repo audit. ~29,000 LOC non-test (19,816 Python in `app/`, 9,148 TS in `frontend/src`).

**There is no state dimension.** A vestigial `state` column exists on `Profile` ([app/models/user.py:54](../../app/models/user.py)) defaulting to `"CA"` — never read, never written, absent from `ProfileCreate` and the serializer. Worse, `county_name` is **globally unique and unscoped by state** ([app/models/county.py:24](../../app/models/county.py), [app/models/local_rule.py:44](../../app/models/local_rule.py)). Montgomery MD and Montgomery NY collide; so do Orange, Washington, and Kings. Adding a second state is a schema migration touching both seeders, both county API routes, the local-rules retrieval service, and the frontend county hook.

**Rough split of the 29k LOC:**

- **~60–65% genuinely portable** — auth, Stripe billing/entitlements/quotas, rate limiting, evidence upload/OCR/Gmail ingest/ranking, exhibit assembly and lettering, autosave, conversation memory, the ReportLab/PyPDF2 rendering *engine*, and most of `fact_gate/` (date/amount/party verification is jurisdiction-agnostic by design).
- **~15% swappable data** — `data/local_rules/*.json`, `forms/*.pdf`, `rfo-questions.json`, `motion-templates.json`, `frontend/src/data/formTemplates.ts` (902 lines, entirely CA), `frontend/src/types/forms.ts`, two duplicate 58-county arrays.
- **~20–25% state-coupled code** — the actual bill.

**Ranked refactor list:**

1. **`app/services/fact_gate/authority_strip.py:35-82`** — the anti-hallucination guardrail is a hardcoded regex vocabulary for `Family Code §`, `California Rules of Court`, and `Cal.App.` reporters. Small file, highest risk: if it doesn't recognize `Md. Code, Fam. Law §` / `Md. Rule 2-311` or `F.C.A. §` / `D.R.L. §` / `A.D.3d`, hallucinated citations pass straight into a filed document. Must become a pluggable per-state ruleset, authored with legal review.
2. **~2,100 LOC of form-code branching** — `court_forms_mapping.py` (689), `form_field_mapper.py` (461), `pdf_packet_service.py` (242), plus `enhanced_pdf_service.py:110-268` and `pdf_service.py:26-336`. Form codes are `if/elif` branches and dict keys, not data. The fix is to make form definitions JSON-per-state behind one generic filler. Biggest single engineering item — and it pays for itself on the second state.
3. **`county_seed.py:59-208`** — the CA RFO procedure is a hardcoded 6-step Python list (file FL-300 → serve → FL-320 response → FL-340 findings), plus `mediation_model` (`recommending`/`confidential`), a California-only concept with no MD or NY analogue that nonetheless flows into the LLM prompt.
4. **Hardcoded CA strings in generated output** — `enhanced_pdf_service.py:216-218` defaults the caption to `SUPERIOR COURT OF CALIFORNIA` / county `SAN DIEGO`; `:268` hardcodes the California perjury clause. Party roles are a `Petitioner`/`Respondent` binary via `Profile.is_petitioner` — MD Circuit Court is Plaintiff/Defendant.
5. **Deadline literals** — `deadline_reminder_service.py:96-207` (including a hardcoded 2025 California court-holiday list), `violation_service.py:313-332`, `frontend/src/utils/courtDays.ts`, `FilingChecklist.tsx:55`.
6. **`gemini_service.py:238-242`** — a validator that flags output for *not containing the words "California"*. It would actively fight a Maryland draft.
7. **Seven duplicated copies of the CA framing + form allowlist** — `llm_service.py`, `gemini_service.py`, `vertex_llm_service.py`, `openai_llm_service.py`, `claude_chat_service.py`, `llm_chat_service.py`, and `frontend/src/components/case/gameplanPrompts.ts`. Seven files to keep in sync per state added.

**One thing we don't have to port:** 28-line numbered pleading paper is not implemented anywhere. The product fills AcroForms and renders MC-030-style declaration bodies.

---

## 5. Recommendation

**Maryland before New York**, on market conditions rather than engineering — the porting cost is roughly the same for either.

- Maryland has an official fillable form (CC-DR-007) for our exact motion, sitting in a documented gap in the state's own free tool, in a state whose non-lawyer document-preparation rules we still need to verify.
- New York has strong statewide forms *and* a free state-run interactive assembler that already does custody modification, enforcement, and support. We would be competing with free at $499.

**Sequencing:** don't port to a second state. Do the state-abstraction refactor *first* (items 1–4 above), against California only, verifying nothing changes for existing users. That converts the second state from a fork into a data-authoring exercise. Attempting Maryland before that refactor produces two divergent codebases and seven prompt files to keep in sync.

---

## 6. Open questions — NOT yet researched

Three research threads died mid-run; these gaps are real and some are launch-blocking for any expansion:

- **UPL in Maryland and New York.** Not established. NY Judiciary Law §§ 478/484 prohibit practicing law and holding out as entitled to practice; whether paid non-lawyer document preparation for family forms is reachable under them is unresolved here. Maryland's Bus. Occ. & Prof. § 10-206 was not reached. Neither state appears to have a registered-preparer category like California's LDA (Bus. & Prof. Code § 6400) — **which means the CA LDA registration and bond posture that the existing UPL analysis relies on does not carry over.** This needs the same seven-walls treatment the CA analysis got, per state, before any launch.
- **National taxonomy** of form-mandatory vs free-form pleading states — incomplete.
- **Software-and-UPL precedent** (*Unauthorized Practice of Law Comm. v. Parsons Technology*, *Janson v. LegalZoom*, the NC/OH LegalZoom settlements) — not retrieved.
- **Arizona / Utah**, partially covered: Arizona's ABS program grew from 19 authorized entities (2022) to 136 (June 2025); Utah's sandbox *contracted* from 39 to 11 over the same period. Arizona looks like the more durable permissive regime, and also certifies non-lawyer Legal Document Preparers. Worth evaluating as an expansion target on regulatory grounds even though it's smaller than NY.
- **Caseload volumes** for MD and NY — not retrieved.

---

## Sources

- [Maryland CC-DRIN General Instructions, Rev. 07/2026](https://www.mdcourts.gov/sites/default/files/court-forms/ccdrin.pdf)
- [Maryland CC-DR-007 Petition to Modify Custody/Visitation](https://www.mdcourts.gov/sites/default/files/court-forms/ccdr007.pdf)
- [Maryland CC-DR-006 Motion to Modify Child Support](https://www.courts.state.md.us/sites/default/files/court-forms/ccdr006.pdf)
- [Maryland Guide & File interview index](https://www.mdcourts.gov/guideandfile)
- [Md. Rule 2-311 motions requirements](https://smartrules.com/guides/maryland-motions/)
- [NY Form GF-17 Petition for Custody/Visitation](https://www.nycourts.gov/LegacyPDFS/FORMS/familycourt/pdfs/GF-17.pdf)
- [NY instructions for GF-17, incl. GF-40 / GF-41](https://www.nycourts.gov/new-york-city-family-court/instructions-completing-form-gf-17-petition-custody-visitation)
- [NY Family Court DIY Forms](https://nycourts.gov/courthelp/diy/familycourt.shtml)
- [NY Custody/Visitation Enforcement DIY](https://nycourts.gov/courthelp/diy/custodyEnforcement.shtml)
- [NY child support forms, 22 NYCRR (F.C.A. Arts. 4, 5-B)](https://www.law.cornell.edu/regulations/new-york/title-22/subtitle-D/chapter-IV/subchapter-A/child-support-forms-family-court-act-articles-4-5-b)
- [NY Judiciary Law § 478](https://codes.findlaw.com/ny/judiciary-law/jud-sect-478/)
- [NY Judiciary Law § 484](https://law.justia.com/codes/new-york/jud/article-15/484/)
- [Stanford CLP, Legal Innovation After Reform: Five Years of Data](https://clp.law.stanford.edu/?p=14095)
- [Arizona Certified Legal Document Preparer Program](https://www.azcourts.gov/cld/Legal-Document-Preparer-Program)
