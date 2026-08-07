# Attorney Review Packet — Family Court Helper
## 04 · Questions Presented (written answers requested)

**Date:** 2026-08-04 · Prepared by the founder (non-attorney). Each question needs a written answer; Q1–Q7 belong in the written opinion (deliverable 2). Citations of the form "[02 §…]" point into the self-audit document; "per our 2026-07-27 research" flags propositions from our internal research brief, to be verified by counsel.

---

## A. LDA registration and the UPL line (for the written opinion)

**Q1. Is LDA registration required?** Per our 2026-07-27 research (to be verified by counsel), B&P §6400 et seq. covers any entity providing compensated self-help services and contains no software exemption [02 QP-A]. As built (document 01), does Family Court Helper require registration as a legal document assistant? If yes: what does registration entail for a software company (per-county registration, bond, §6410 contract rules — per our 2026-07-27 research), what product/contract changes follow, and is registration even *available* to a corporate software operator — or is restructuring required?

**Q2. Is the "not a registered LDA" footer sustainable?** The website footer states: "Family Court Helper is not a registered legal document assistant under California Business and Professions Code sections 6400 et seq." (`website/index.html`). We copied this posture from LegalZoom's acknowledgment (per our 2026-07-27 research, to be verified by counsel). Is this language protective, neutral, or an admission that harms us? Should it be kept, reworded, or removed — and does your answer change depending on Q1?

**Q3. Does the LLM's active drafting cross the UPL line as built?** This is the core question [02 QP-B]. The model composes first-person declaration prose from the user's intake answers — more active than form-field transcription. It is prompted as a formatter only ("ONLY use facts the user provided... NEVER recommend a course of action" — `claude_llm_service.py`), and a deterministic gate strips invented facts and citations. Is "self-help service at the customer's specific direction" a sustainable characterization of this pipeline, or does composing prose itself constitute practicing law regardless of constraints?

**Q4. Do the fact gate and user-review flow matter legally?** Our internal theory is that the gate plus user review turns the AI into an editor of the customer's own statement [02 Wall 1]. Does this architecture actually carry weight in a UPL/LDA analysis, or is it legally irrelevant engineering? If it matters: what would make it matter *more* (e.g., recorded per-section acceptance, mandatory user edit passes, blocking export until review completes)?

**Q5. Must we record affirmative per-section acceptance?** Users currently review each section and can regenerate by re-answering, but nothing records "I approve this section," and PDF export is not conditioned on review [02 red-flag 5]. Is a recorded adoption trail necessary (or materially protective), and what should it capture?

**Q6. The gameplan feature: remove, neutralize, or defensible?** As built, it prompts the LLM for "analysis of my situation and rights, recommended legal strategy, which California court forms I need to file," bypasses the fact gate, and is advertised as "determines exactly which California forms you need" [02 red-flags 1–2]. Our default is to remove it at launch or reduce it to a fixed neutral checklist of published process steps. Please rule on: (a) is any per-case-input version of this feature permissible; (b) if reduced to a static checklist, what may it contain; (c) does presenting form *information* ("an FL-300 is how people request order changes") versus form *selection* hold up as a line, and how must it be worded?

**Q7. Does "free" insulate anything?** Drafting, preview, and the gameplan are free; only the clean PDF is paid. Per our 2026-07-27 research (to be verified by counsel) the statute reaches *compensated* self-help services. Are the free surfaces still "for compensation" as part of a paid funnel, or does the free/paid boundary do any legal work for us?

## B. Disclaimers, guidance text, and the human surfaces

**Q8. Is the disclaimer stack sufficient?** Website footer stack vs. the abbreviated in-app footer vs. the Terms draft [02 Wall 3, red-flag 6]. What must the final stack say, and where must it appear (every app page? checkout? PDF itself?)?

**Q9. What does the guidance-text carve-out require of us?** Document 03 is the corpus. Specifically: (a) approve/revise/strike per category; (b) is attorney approval of our paraphrases sufficient, or must statements be anchored to court-published sources (per our 2026-07-27 research the carve-out is "general published factual information written or approved by an attorney" — to be verified by counsel); (c) is the git-snapshot + diff-re-approval process in 03 §3 adequate documentation that the corpus "was approved by an attorney"; (d) priority review of the emergency page (03 §2.5), which paraphrases DVRO/ex parte procedure for an at-risk audience.

**Q10. The 1-on-1 guided session.** The paid package includes an unscripted session where the non-attorney founder walks a customer through the process; no protocol or disclaimers exist [02 Wall 5]. Please answer: (a) can this offering exist at all; (b) if yes, write or approve its rules — scope (software navigation and published process only?), a required opening disclaimer, forbidden topics, an escalation script for "what should I do" questions, recording/notes policy; (c) does offering a human session change the UPL/LDA analysis in Q1/Q3?

## C. California automatic-renewal law and billing (deliverable 4)

**Q11. Does ARL apply to this structure, and are we compliant?** Facts: $499 at checkout, then exactly two monthly $99 charges via a Stripe subscription schedule (30-day trial, 2 iterations, cancels itself), $697 hard cap, access permanent afterward; cancel anytime via in-app "Manage billing" → Stripe hosted portal [01 §4]. Per our 2026-07-27 research (to be verified by counsel), ARL-style rules require conspicuous pre-purchase disclosure, affirmative consent, a confirmation with cancellation instructions, and cancellation as easy as signup. (a) Do these rules apply to a capped installment plan on subscription rails? (b) Do our current disclosures (hero, pricing card, FAQ, pre-checkout modal — quoted in 01 §4 and 02 Wall 6) satisfy the disclosure prong? (c) What exactly must the checkout capture as affirmative consent — we currently have **no checkbox and no Stripe consent collection** [02 red-flag 3]; specify the required text and mechanics. (d) What must the post-purchase confirmation email contain? (e) Is the Stripe-hosted-portal cancellation path sufficient for "as easy as signup," and may we keep the marketing claim "two clicks, no phone calls"?

**Q12. Guarantee and refund language.** Public promise: "email us within 60 days of your first payment and we'll refund it in full — no questions, no hoops" plus "this is a promise about your money, not your case" (`website/index.html`; `PaywallModal.tsx`). Operationally the refund is manual via the Stripe dashboard; no written SOP exists [02 Wall 6]. (a) Any consumer-protection problems with the guarantee wording? (b) Does "refund it in full" bind us to refunding all installments paid — and should it? (c) What internal refund policy document should exist so operational reality provably matches the copy? (d) After a mid-schedule cancellation (user cancels before installment 2 or 3), what are we obligated to deliver, and does current copy create obligations we don't intend?

**Q13. Terminology consistency.** One screen says "you can subscribe whenever you're ready" (`BillingCanceled.tsx`) while everything else frames installments [02 Wall 2]. Does mixed subscription/installment terminology create ARL or deception exposure, and which single characterization should all copy use?

## D. Claims accuracy and remaining sweep

**Q14. Substantiation of accuracy claims.** The FAQ states "every sentence is checked against your answers, and no legal citations are ever invented" (`website/index.html`). The gate deterministically checks amounts/dates/ages/party roles and strips all unverified citations, and flags — but does not semantically verify — every sentence [01 §2.3]. Is this claim adequately substantiated as worded, or must it be qualified (per our 2026-07-27 research, "hallucination-free"-style claims have been publicly debunked and invite FTC-style scrutiny — to be verified by counsel)?

**Q15. Privacy claims to verify during the privacy/terms sign-off** (deliverable 1): "We never use your content... to train AI models"; "never sold, never shared with the other side"; Gmail read-only handling; 30-day deletion promise; 24-month inactive deletion (`PrivacyPolicy.tsx`; backend facts in 01 §2.7). Confirm each is supportable given our vendors (Anthropic API, Google Cloud, Supabase, Stripe) or tell us what to change. Also: any CCPA/CPRA obligations we've missed for this data (abuse allegations, children's information typed by parents)?

**Q16. Anything we didn't ask.** The self-audit [02] found seven concrete contradictions between the product and our own rubric. What did *we* miss? We would rather hear it now than after launch — please treat the packet as an invitation to flag anything in the product, copy, or structure that concerns you, whether or not a question above covers it.

---

*Requested output formats: Q1–Q7 → the written opinion letter; Q8–Q10 → markup/memo on documents 02–03; Q11–Q13 → short ARL memo; Q14–Q16 → notes in whichever deliverable fits. Contact: Sam Brody, sambrody34@gmail.com.*
