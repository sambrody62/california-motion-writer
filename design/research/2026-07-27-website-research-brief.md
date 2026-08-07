# Website Research Brief — Family Court Helper
Date: 2026-07-27 · Inputs: 4 parallel deep-research passes (pricing anchors, willingness-to-pay, trust, DIY failure modes)

## Strategic answers (user-confirmed framing)
- **Core user to win first:** priced-out lawyer shoppers — consulted/wanted a lawyer, hit the cost wall.
- **Real competition:** free DIY (court self-help + facilitators + ChatGPT) below; unbundled attorneys ($1.5k–$3k/draft) above.
- **Market:** all of California.
- **Key unknowns researched:** will they pay $499 + $99/mo; what builds/breaks trust.

---

## 1. Pricing landscape (anchor map)

| Alternative | One-motion-cycle cost |
|---|---|
| DIY + Family Law Facilitator | $0–$135 (fees often waived via FW-001) |
| Generic AI pro-se tools / ChatGPT | $0–$150 |
| LDA doc prep, one RFO packet | $495–$600 + fees (re-charges per document) |
| Unbundled attorney, draft only | $1,500–$3,000 |
| Unbundled attorney, draft + one hearing | $2,500–$5,000 |
| Full-rep retainer (entry; refills) | $3,000–$10,000 |
| Contested custody, full rep | $15,000–$40,000+ per parent |

- FCH one-cycle effective cost: **$598–$796** ($499 + 1–3 × $99).
- $499 lands exactly on the LDA price band (CalDocPrep RFO $495; Superior Court Docs $500; LDA Legal Solutions $499) and Hello Divorce's $500 DIY plan.
- **Position = the empty band between the $495 typist (can't advise, can't write persuasively, re-charges per doc) and the $1,500+ attorney draft.** Anchor against the unbundled attorney, not the LDA.
- 71% of legal consumers prefer flat predictable pricing (Clio) → lead with total-cost transparency: "everything for one motion: under $800."
- Cheap AI competitors exist (Self Representation AI $49/mo; Pro Se Tools $150 one-time). Defense: CA-specific FL-300/Response workflows + county rules + court-ready output.

## 2. Willingness to pay (first-person evidence)

- Price-out moment is real and quotable: "$5,000 retainer, $15k–$20k total"; "$100k to get full custody"; "spent 10–15k … for absolutely nothing." $499 reads as ~10% of the retainer they walked away from.
- **$499 one-time: defensible.** Matches LDA band and Hello Divorce DIY $500; burned-by-lawyer segment demonstrably pays hundreds–thousands.
- **$99/mo: no market comparable.** Only subscription analog is Hello Divorce's optional $30/mo add-on. All approvingly-cited prices are one-time. All subscription evidence found is negative (LegalZoom/Rocket Lawyer renewal + cancellation horror stories dominate their complaint corpus). Job is episodic (one RFO, one hearing) → churn after hearing date, resentment before.
- Audience is **bimodal**: burned-by-lawyer (can pay) vs fee-waiver-poor anchoring at $0 ("every dollar goes to rent"). Build the site for the first without insulting the second.
- **ChatGPT is the free competitor and wins cases** ("won full custody pro se" with ChatGPT + state website). Its documented failure mode: procedural scaffolding (user filed 12 motions with no certificate of service). Product must own proof-of-service/attachments, not just declarations.
- County-compatibility failure is the #1 documented reason online legal forms get called scams ("wasted $150", county bounced it). County DB is the moat; one bounced filing = the review that kills this category.

## 3. Trust (builders, breakers, regulatory)

Scam archetype in this exact niche: fake paralegals preying on self-represented custody moms (OC "Angel Law" scheme, 2025; State Bar fraud alerts). State Bar trains consumers to: verify attorneys by bar number, distrust full-upfront payment, distrust outcome promises.

**Top trust-builders (ranked):**
1. Named, State-Bar-verifiable CA attorney attached to product (bar # + Attorney Search link).
2. Watermarked full preview before payment ("see your actual motion before you pay") — no comparable service offers it.
3. Plain-English guarantee with better terms than LegalZoom's (refund until download/file; no "once submitted" trap).
4. Transparent billing: price on screen one, two-click cancel, no card-capture trial. Billing — not documents — is the category's #1 complaint source.
5. Honest AI story: official Judicial Council forms; drafts only from your stated facts; never invents citations; every sentence checked against your answers (fact gate). "Will a court accept this?" FAQ addressing the sanctions news cycle.
6. Named founder, real address/phone/LLC.
7. Honest comparison chart that includes the free option.
8. Google Business Profile + Trustpilot live at launch; seeded-cohort reviews; 100% response rate.
9. Security/privacy specifics (they're typing abuse allegations).
10. Normalcy proof: 90% of CA family law cases have a self-represented side.

**Top trust-breakers:** billing surprises; any legal-advice/outcome implication ("win custody"); the word "paralegal" (title-restricted, B&P §6450); "hallucination-free" claims (publicly debunked — Stanford: even Westlaw/Lexis AI 17–33%); hiding the AI; anonymous operation; pay-before-seeing-anything; mid-flow upsells; fake/gated testimonials; "guaranteed accepted by all CA courts."

**Launch-blocking regulatory items:**
1. **LDA/UPL exposure (B&P §6400 et seq.) — UNRESOLVED.** Statute covers any entity providing compensated self-help services; no software exemption. LegalZoom operates unregistered via ToS acknowledgment + "attorney-approved published information" carve-out + pure self-direction. FCH's LLM *drafting/rewriting* is more active than LegalZoom's form-filling → weaker position than the precedent. **Needs written CA attorney opinion pre-launch** (fold into planned attorney review). If LDA route instead: per-county registration, $25k bond, §6410 contract rules.
2. Full disclaimer stack before first sale (not a law firm / no legal advice / no attorney-client relationship / self-help at your specific direction / scope-of-review limit / pointer to legal aid). Footer + ToS + checkout acknowledgment. Verbatim models: LegalZoom ToS, Hello Divorce footer.
3. CA automatic-renewal law compliance for any subscription: conspicuous pre-purchase disclosure, affirmative consent, confirmation, cancellation as easy as signup.
4. Q&A guidance text must be attorney-reviewed/approved (documented) to satisfy the §6400 carve-out; product copy must never say "tells you what to file" / "builds your argument."

## 4. Why free DIY fails (evidence for "why pay at all")

Five claims, each sourced (see agent report for URLs):
1. 70% of CA divorce cases have an unrepresented side at filing, 80% by judgment (~200k petitions/yr) — Judicial Council data via Cal. Law Review.
2. The whole self-help system runs on ~336 FTE staff for 40M people; ~44% of its 1M annual visits are ≤5 minutes; courts' own survey: top complaints are "needs more staff," "wait times too long," "appointments hard to get" (Judicial Council report to Legislature, 2021).
3. The free Family Law Facilitator is, by law, not your attorney: no legal advice, neutral (serves your opponent too), nothing confidential, "not responsible for the outcome of your case" (OC Superior Court).
4. Declarations are capped at 10 pages (CRC 5.111), must be firsthand + admissible; non-compliant declarations get disregarded; practitioners describe typical pro se declarations as conclusory with improper evidence.
5. Courts publish standing rejection lists (missing FL-192/FL-141, missing mandatory language, notarization); counties require local forms that don't exist in the statewide packet (Riverside RI-FL004, San Joaquin FL-271).
Plus: 62% of judges surveyed (ABA) say outcomes are worse for the self-represented.

Caution: the circulating "60% of self-rep litigants make FL-300 mistakes (2023 report)" stat could NOT be traced to a primary source — do not use.
Nuance for product: judges distrust declarations that read third-party-written — drafting must preserve the client's authentic first-person voice (already aligns with fact-gate approach).

---

## Revised answers to the four site questions

1. **Who:** the priced-out lawyer shopper — quoted $5k retainer / $15k+ total, walked away. Secondary: burned-by-lawyer parents who already spent thousands and now distrust hourly billing. Not built for (but not insulting to): fee-waiver-poor parents anchoring at $0.
2. **What to show:** (a) the actual watermarked motion before payment — the single strongest trust + proof move; (b) the gap: "more than a $495 typist, 1/4 the price of an attorney draft"; (c) procedural completeness — proof of service, attachments, county forms — the exact place free ChatGPT fails; (d) the named attorney + bar number.
3. **What to answer (in order):** Will a court accept this? (Judicial Council forms + county checklist — never "guaranteed accepted") · Is this legal advice? (no — plain, prominent) · What does it cost, total? (flat transparency, cancel terms) · How is this different from ChatGPT/free help? (county rules, service scaffolding, fact-checked drafting) · How fast? · What happens to my information?
4. **How to come off:** calm, competent, verifiable — the anti-pattern of both the fake-paralegal scam profile (anonymous, urgent, pay-up-front) and the subscription-trap legal-tech profile (hidden billing). ~70% authority / 30% warmth. The AI is disclosed plumbing, not the pitch.

## Open pricing decision (flag for user)

Research supports $499 setup; it does not support $99/mo as framed. Options:
- **A. Keep structure, reframe hard:** "everything for one motion — under $800 total; cancel anytime in two clicks; most users need 1–2 months." Mitigates but doesn't remove the no-comparable problem.
- **B. Flat per-motion:** e.g. $699–$799 one-time per motion cycle (RFO + Response + revisions until hearing). Matches every price this audience cites approvingly; loses recurring revenue.
- **C. Hello Divorce hybrid:** $599–$699 one-time + optional ~$29/mo support tier. Market-tested shape.
Marketing-panel debate assumed $499 + $99/mo; this evidence may warrant re-running that question.

## Implications for the website outline (next step)
Hero = the gap + guarantee + price · proof block = watermarked sample + attorney/bar # · "why not free" section = claims 2–5 above · "why not ChatGPT" section = certificate-of-service story · pricing block = total-cost transparency + cancel terms · trust/FAQ = court acceptance, legal-advice boundary, privacy · footer = full disclaimer stack.
