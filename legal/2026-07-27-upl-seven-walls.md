# The Seven UPL Walls — 2026-07-27

**Source:** Founder synthesis of B&P §6400 et seq., litigated positions (LegalZoom, DoNotPay), and the website research brief. **Not legal advice.** This is the risk framing the product operates under until the written CA attorney opinion (launch blocker) exists.
**Related:** [website research brief — UPL section](../design/research/2026-07-27-website-research-brief.md) · loaded by `/legal-team` in Phase 1 as the product-specific rubric.

The honest framing: what makes the LegalZoom position survivable is a short list of specific facts about how the product works and talks. All controllable for free. This is risk reduction, not immunity. Ordered by how much each wall matters.

## Wall 1 — The user must be the author (load-bearing)

The entire theory is §6400's "self-help service at the customer's specific direction." Every feature decision flows from it:

- **The LLM never adds content — it only reworks the user's stated facts.** The fact gate already enforces this; it is now the most important *legal* control, not just a quality feature. Never weaken it, never ship a path that bypasses it. The resume-path issue in the deferred list (re-poisoning bug) is now a **legal bug**, not just a quality bug.
- **The user must review and affirmatively accept every section** before it lands in the document. Show the draft, require approve-per-section (or edit), and record that they did. Target paper trail: "the customer directed, reviewed, and adopted every word." This turns the AI from ghostwriter into editor of their own statement — which also matches the research finding that judges distrust declarations that read third-party-written.
- **Never select the form or the remedy for them.** The flow can present published information ("an FL-300 is how people request order changes"), but the user clicks "I want to file an RFO" — the software never concludes it for them. Audit the intake for anyplace the product *decides* rather than *informs*.
- **Riskiest feature built: the gameplan/personalized-analysis.** Anything that takes their facts and outputs "here's your situation and what to do about it" is applying law to facts — the definition of the line. Tightest move: gate it off at launch, or reduce it to a neutral checklist of published process steps. This is the feature an attorney will flag first; pre-empt it.

## Wall 2 — Copy discipline

The cheapest wall; where most companies bleed. Grep marketing, site, app copy, and support macros.

**Never, anywhere:** "paralegal" (criminal title restriction, §6450) · "legal advice" as a thing we provide · "we tell you what to file" · "builds your argument/case" · "legal strategy" (already softened to "action plan" — keep it) · "win custody" or any outcome language · "replaces a lawyer" / "no lawyer needed" (the exact claim the FTC nailed DoNotPay for) · "attorney-quality" · "guaranteed court acceptance."

**Instead:** "self-help document preparation software" · "at your direction" · "you make all the decisions" · "based only on facts you provide" · "formats your words into court-ready documents."

The controversy marketing survives fully intact — attack retainer prices, publish the 336-staff stat, name the system. The fight is "justice costs too much," never "you don't need lawyers."

## Wall 3 — The disclaimer stack

Adapt LegalZoom's + Hello Divorce's litigated stack (verbatim models are in the research brief): not a law firm / not an attorney / no legal advice, opinions, or recommendations about rights, remedies, options, or strategies / no attorney-client relationship / self-help services at your specific direction / any review limited to completeness and consistency, never legal sufficiency / pointer to legal aid, the local bar, and court self-help centers. Include LegalZoom's California-specific acknowledgment of non-registration as an LDA under §6400 et seq.

**Placement:** footer on every page, ToS, and a **required checkbox at checkout** — the checkout click is the one that counts; it creates the record that they were told before paying.

## Wall 4 — Source guidance text from the courts themselves

The workaround for the missing attorney sign-off. The carve-out protects "general published factual information written or approved by an attorney" — currently unsatisfiable on the attorney half. Next-best position: Q&A guidance text quotes, paraphrases, and links the California courts' own self-help materials (selfhelp.courts.ca.gov, county packets, official FL-300 instructions). Court-published guidance is prepared under attorney supervision; "we present the courts' own published information, with citations" is a far stronger posture than self-written guidance. Pass over every explanatory string in the intake: anything not anchorable to an official source gets rewritten until it is, or cut. Bonus: on-page court-source links are a trust signal.

## Wall 5 — Support is where UPL happens by accident

The product can be perfectly clean and one support email ruins it. Someone will ask "should I file this before or after the hearing?" — answering it is legal advice for compensation. Canned response, zero exceptions (including DMs, especially when certain of the answer):

> "I can't advise on your legal situation — that's a question for the court's free self-help center [link] or an attorney. I can help with how the software works."

## Wall 6 — Billing hygiene as legal armor

Flat one-time pricing kills the entire auto-renewal-law surface — a whole compliance domain gone for free. Refund-on-complaint policy honored instantly and gracelessly fast: regulators find companies through complaint patterns; a refunded customer almost never files one. The guarantee headline's operational reality must match the copy exactly.

## Wall 7 — Stay software-only

Don't file, don't serve, don't "submit to the court for you" — the user downloads and files. Physical filing/serving is classic LDA conduct and would strengthen the registration argument. **The product ends at the PDF.**
