# Attorney Review Packet — Family Court Helper
## 02 · UPL / LDA Self-Audit Against Our Internal "Seven Walls" Rubric

**Date:** 2026-08-04 · Prepared by the founder (non-attorney).

**How to read this document.** In July 2026 we wrote an internal risk rubric — "the seven walls" (`legal/2026-07-27-upl-seven-walls.md`) — synthesizing our own research into B&P §6400 et seq., the LegalZoom operating posture, and the DoNotPay FTC action (all per our 2026-07-27 research, to be verified by counsel). This document audits the product **as actually built** against that rubric. Every conclusion below is **our internal assessment, offered for validation — not a legal conclusion.** Where the product contradicts our own rubric, we say so first.

---

## Red-flag summary: where the product currently contradicts our own rubric

We list these first because they are the places we most need counsel's judgment, and because hiding them would defeat the purpose of the review.

1. **The gameplan feature is live and does the exact thing Wall 1 prohibits.** The rubric says the riskiest feature is anything that "takes their facts and outputs 'here's your situation and what to do about it'" and directs us to gate it off or neutralize it. It is currently live, free, and its prompt (`frontend/src/components/case/gameplanPrompts.ts`) literally requests: *"Create a comprehensive legal gameplan: analysis of my situation and rights, recommended legal strategy, which California court forms I need to file, a recommended filing timeline..."* Its output bypasses the fact gate, and the dashboard advertises: *"Our AI creates a personalized action plan and determines exactly which California forms you need"* (`frontend/src/components/case/`, `Dashboard.tsx`) — while Wall 1 says "Never select the form or the remedy for them."
2. **Our own Terms draft contradicts the gameplan.** `frontend/src/components/legal/Terms.tsx`: *"We do not tell you what legal strategy to choose... or recommend one option over another."* The gameplan's internal field is named `legalStrategy` and its UI section is titled "Recommended Approach."
3. **No required acknowledgment at checkout.** Wall 3 requires "a required checkbox at checkout — the checkout click is the one that counts." The pre-checkout modal (`PaywallModal.tsx`) has no checkbox and no disclaimer-stack acknowledgment, and the Stripe session passes no `consent_collection`/`custom_text`.
4. **Wall 6's premise is obsolete.** The rubric says "flat one-time pricing kills the entire auto-renewal-law surface." Pricing has since changed to $499 + two $99 recurring installments on Stripe subscription rails with a 30-day trial. The ARL surface is re-opened and the rubric was never updated; the checkout consent surface (item 3) is bare.
5. **No affirmative per-section acceptance.** Wall 1 requires "review and affirmatively accept every section... and record that they did." Users review and can regenerate via re-answering (`PreviewSections.tsx` Edit buttons), but nothing records adoption, and PDF export is not conditioned on completing review.
6. **The in-app footer is a fraction of the website footer stack.** Website footer carries the full litigated-model stack including LDA non-registration language; the in-app `LegalFooter.tsx` says only: *"Family Court Helper is a document-preparation tool. It does not provide legal advice, and using it does not create an attorney–client relationship."* Wall 3 requires the stack on every page.
7. **Most Q&A help text is self-written, not court-sourced.** Wall 4 requires every explanatory string to be anchored to official court materials or cut. Representative unanchored examples in document 03. (This is precisely the gap deliverable 3 — attorney approval — is meant to close.)

---

## Wall 1 — The user must be the author (load-bearing)

**Rubric requires:** The LLM never adds content, only reworks the user's stated facts (fact gate enforced, never bypassed); user affirmatively accepts every section, with a record; the software never selects the form or remedy; the gameplan is gated off or neutralized.

**What the product does today:**
- *LLM adds no content:* enforced twice. Prompt level — `claude_llm_service.py` `UPL_GUARDRAILS`: "ONLY use facts the user provided. NEVER invent facts, dates, names, events, or allegations." Code level — the deterministic fact gate (`app/services/fact_gate/`) strips unverified citations and addresses, forces unmatched amounts/dates/ages to `[TO BE COMPLETED]`, corrects party roles, and flags advice-phrases and invented quantifiers. Corrections are stored per section and shown to the user. The previously identified resume-path "re-poisoning" bug (blank draft values contaminating the gate's ground truth) was fixed in commit `9a83606`.
- *Gate coverage gap:* the gate runs on motion sections. Gameplan/chat output does not pass through it.
- *Form/remedy selection:* in the motion flow, the user picks the path (RFO / Response / enforce) via `MotionFlowSelector.tsx`. But the gameplan recommends forms ("recommendedForms" constrained to a list of FL-series codes) and the dashboard says the AI "determines exactly which California forms you need."
- *Affirmative acceptance:* not built (red-flag 5 above).
- *Gameplan:* live and free (red-flags 1–2 above).

**Our internal assessment (for validation):** the drafting pipeline itself sits close to the rubric's target — "the customer directed, reviewed, and adopted every word" — except for the missing acceptance record. The gameplan, as prompted today, appears to us to be applying law to facts. Our default plan, absent contrary advice: remove the gameplan at launch or reduce it to a fixed, neutral checklist of published process steps with no per-case analysis; rename all "strategy/analysis" fields; route any surviving output through the fact gate and the advice-phrase flags.

**Questions for counsel:** Q3–Q7 in document 04 (does active LLM drafting cross the line; does the fact gate + review flow matter legally; must acceptance be recorded; is the gameplan salvageable in any form; does the free/paid boundary matter, i.e., is a free gameplan still "for compensation" as part of a paid funnel — per our 2026-07-27 research the statute covers compensated self-help services, to be verified by counsel).

## Wall 2 — Copy discipline

**Rubric requires:** never "paralegal," "legal advice" (as offering), "we tell you what to file," "builds your argument/case," "legal strategy," outcome language, "replaces a lawyer," "attorney-quality," "guaranteed acceptance." Prefer "self-help document preparation software," "at your direction," "you make all the decisions," "formats your words."

**What the product does today:** A full sweep of `website/index.html` and the copy decks (`copy/*.md`, each marked "walls-checked, not legal clearance") found **zero instances of the banned terms** in public-facing copy. The preferred framings are used throughout (hero, FAQ, footer). The FAQ's legal-advice answer: *"No. Family Court Helper is self-help software. It formats the facts you provide into court-ready documents at your direction — it doesn't advise you on what to ask for or how a judge might rule."*

**Exceptions and near-misses (for counsel's eye):**
- The gameplan UI ("Recommended Approach," "Case Analysis," "personalized action plan based on your case details") — in-app, not marketing, but user-facing (red-flag 1).
- `BillingCanceled.tsx`: "you can **subscribe** whenever you're ready" — inconsistent with our installment framing; trivial fix, noted for the ARL review.
- The FAQ claim "every sentence is checked against your answers": the fact gate deterministically checks amounts, dates, ages, party roles, and citations in every sentence, plus flag scans; whether the sentence-level claim is adequately supported is Q14.

**Our internal assessment (for validation):** marketing copy holds the wall; in-app gameplan copy breaches it.

## Wall 3 — The disclaimer stack

**Rubric requires:** the adapted LegalZoom/Hello Divorce stack (not a law firm / no legal advice / no attorney-client relationship / self-help at your specific direction / review limited to completeness and consistency / pointer to free help / California LDA non-registration acknowledgment), placed in the footer of every page, the ToS, and a required checkout checkbox.

**What the product does today:**
- **Website footer** (`website/index.html` lines ~190–193) carries the full stack verbatim, including: *"Family Court Helper is not a registered legal document assistant under California Business and Professions Code sections 6400 et seq."* and pointers to court self-help, LawHelpCA, and county bar referral.
- **ToS draft** (`Terms.tsx`) carries the substantive elements; pending attorney review (deliverable 1).
- **In-app footer** (`LegalFooter.tsx`) is abbreviated — two sentences, no "specific direction," no scope-of-review limit, no LDA acknowledgment (red-flag 6).
- **Checkout checkbox:** absent (red-flag 3).

**Questions for counsel:** whether the stack's content is sufficient and correctly worded (Q8); whether the "not a registered LDA" sentence is sustainable or an admission (Q2 — see Questions Presented below); required placement (footer variants, checkout).

## Wall 4 — Source guidance text from the courts themselves

**Rubric requires:** every explanatory string in the intake anchored to official court materials (selfhelp.courts.ca.gov, county packets, official form instructions) — our stopgap for the carve-out that (per our 2026-07-27 research, to be verified by counsel) protects "general published factual information written or approved by an attorney," which we cannot currently satisfy on the attorney half.

**What the product does today:** mixed. Court-source links exist in the generic filing checklist, the emergency page (DVRO/ex parte links to selfhelp.courts.ca.gov and courts.ca.gov), and the Terms draft. But the Q&A help text in `rfo-questions.json` is self-written and unanchored — e.g., *"Emergency orders are for immediate danger or irreparable harm"*; *"Courts need to know what's different now."* County local-rules data is compiled from court websites but ships with an "unverified — always confirm with the court" banner until human-verified. Full inventory with excerpts: document 03.

**Our internal assessment (for validation):** this wall is roughly half-built. Deliverable 3 (attorney approval of the guidance corpus) would convert the stopgap into the carve-out's actual condition — which is exactly why it is one of the four asks.

## Wall 5 — Support is where UPL happens by accident

**Rubric requires:** a canned, no-exceptions refusal for any "what should I do" question, redirecting to the court self-help center; no advisory answers in any channel.

**What the product does today:**
- No user-facing chatbot exists (verified by tests). The chat backend that powers the gameplan carries the guardrail *"never legal advice, never a recommendation between legal options"* — but the gameplan prompt overrides its spirit (red-flag 1).
- Support is founder-run email; the canned-response policy exists on paper in the rubric but has no enforcement mechanism or macro system yet.
- **The 1-on-1 guided session** (promised in the paid package: "a 1-on-1 guided session to walk through the process together," `PaywallModal.tsx`) is an unscripted human conversation between the non-attorney founder and a paying customer about their case materials. No protocol, script, recording policy, or disclaimer set exists.

**Our internal assessment (for validation):** the session is the largest un-analyzed human-advice surface in the product; it was added for trust/conversion without a legal design. We need counsel to either write the rules for it (script boundaries, "software navigation only" scope, opening disclaimer) or tell us to cut it. Q10.

## Wall 6 — Billing hygiene as legal armor

**Rubric requires (as written 2026-07-27):** flat one-time pricing eliminating the auto-renewal surface; instant graceless refunds; guarantee copy matching operational reality.

**What the product does today:** pricing changed after the rubric was written (red-flag 4). Facts, per document 01 §4: $499 immediately + two $99 recurring charges via Stripe subscription schedule (30-day trial, then 2 iterations, `end_behavior: cancel`), hard $697 cap, access permanent after `paid_in_full`; cancel via Stripe hosted portal from an in-app "Manage billing" button; 60-day money-back guarantee honored manually (no refund code; founder refunds via Stripe dashboard).
- Disclosure copy is consistent and prominent across surfaces (hero, pricing card, FAQ, pre-checkout modal, post-purchase page — all quote "$499... two monthly payments of $99 — $697 total... billing stops automatically").
- Missing: checkout affirmative consent to the recurring charges (no checkbox, no Stripe consent collection); confirmation-email content not yet defined; no written internal refund SOP matching the 60-day promise.

**Our internal assessment (for validation):** we assume ARL disclosure/consent/confirmation/easy-cancellation rules apply to this structure because charges recur, even though it is a capped installment plan (per our 2026-07-27 research, to be verified by counsel). Deliverable 4 asks counsel to confirm what the checkout and site must show and capture. Q11–Q13.

## Wall 7 — Stay software-only

**Rubric requires:** never file, serve, or submit to the court; the product ends at the PDF.

**What the product does today:** compliant. No filing/serving/e-filing features exist; checklists instruct the *user* to file and serve ("File proof of service (Form FL-335) with the court..."); copy says the user files. The only human service is the 1-on-1 session (Wall 5), which is described as walking through the process, not doing it.

**Our internal assessment (for validation):** holds, provided the guided session never drifts into doing filing tasks for the customer — another reason to script it (Q10).

---

## Questions Presented from our research brief (for the written opinion)

These two points come from `design/research/2026-07-27-website-research-brief.md` §3 ("Launch-blocking regulatory items"), and we present them as questions, not conclusions:

**QP-A. The no-software-exemption problem.** Per our 2026-07-27 research (to be verified by counsel): B&P §6400 et seq. covers any entity providing compensated self-help services, and we found **no software exemption** in the statute. LegalZoom operates unregistered via a ToS acknowledgment, the "attorney-approved published information" carve-out, and pure self-direction. Is that reading right, and is that operating posture available to us?

**QP-B. The LegalZoom-comparison concern — we may be worse-positioned than the precedent.** Per our 2026-07-27 research (to be verified by counsel): FCH's LLM actively *drafts and rewrites* prose from the user's answers, which is more active than LegalZoom's form-field transcription — so our position may be **weaker than the precedent we are leaning on**. Does the combination of (i) formatting-only prompting, (ii) the deterministic fact gate, and (iii) user review/adoption bring the LLM's role back inside "self-help service at the customer's specific direction," or does active drafting cross the line regardless? This is the heart of the opinion we are requesting (Q3–Q5).

---

*All file paths reference the repository; verbatim quotes were pulled 2026-08-04. Full numbered question list: document 04.*
