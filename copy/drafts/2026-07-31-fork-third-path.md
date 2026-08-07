# Copy: How-it-works fork — lead-in, third path, bridge — 2026-07-31

> **Walls-checked, not legal clearance.** Copy in this document was swept against the product's
> banned-language rubric ([legal/2026-07-27-upl-seven-walls.md](../../legal/2026-07-27-upl-seven-walls.md), Wall 2)
> on 2026-07-31 by /copy-team, an AI persona panel. A PASS is a language sweep only; /legal-team review
> and real counsel own legal clearance. The written California attorney opinion remains a launch blocker;
> nothing here substitutes for it. Items marked FLAG require /legal-team before publishing.

Mode: write | Experts: all 5 | Supersedes: [2026-07-28-how-it-works.md](2026-07-28-how-it-works.md)
Surface: website/index.html how-it-works section + styles.css | Trigger: owner screenshot review 2026-07-31 ("section confusing; app can do violations")
Feature verification: violations/enforcement path confirmed complete and user-reachable (app/api/v1/endpoints/violations.py, ViolationIntake.tsx, 10 passing tests) BEFORE marketing it.

## Owner's reframe (session decision, load-bearing)
The boxes are the **capability menu** (what you can do here); the numbered items are **process reassurance**, not literal steps — owner: "these aren't actually steps when you read them." Resolution chosen: keep the promise-titles untouched, reframe the connective copy so nothing mislabels them.

## Chosen copy
Lead-in (new, above boxes): "Whatever's in front of you tonight, there's a path for it:" (Handley)
Third box (new, after "I got served…"): **There's an order, but they're not following it** — hint: "Document what's happening and ask the court to enforce your order"
Bridge (new, below boxes): "Whichever you pick, here's what you can count on:" (facilitator, per owner direction 1)
Steps 1–4: UNCHANGED (2026-07-28 approved text)
Consistency edit: deliverables list → "Your complete motion — Request for Order, Response, or enforcement — on the current official California court forms"
CSS: `.fork-lead` rule (new, used by lead-in and bridge); desktop fork grid 2 → 3 columns

## Variants considered
| # | Variant | Persona | Status |
|---|---|---|---|
| L1/L2/L3 lead-ins | Wiebe / Handley / Podmajersky | **L2 chosen** |
| B1/B2/B3 "four steps" bridges | Wiebe / Handley / Ogilvy | all rejected — owner: items aren't steps |
| Direction 1/2/3 (reframe / action+promise hybrid / no bridge) | panel | **1 chosen** (2 was panel recommendation — recorded, overruled) |

## Walls check
| Item | Verdict | Note |
|---|---|---|
| Enforcement box | PASS | User self-selects situation (Wall 1 pattern); no "contempt" in marketing hint (app presents tracks neutrally); no county-routing promise for this path (violation flow courthouse routing is San Diego-centric today) |
| "here's what you can count on" | PASS | Process promise, not outcome promise |
| All new lines | PASS | No banned terms |

## Claims and sources
| Claim | Label | Source |
|---|---|---|
| App supports violation/enforcement filings end-to-end | VERIFIED | Explore pass 2026-07-31: endpoints + UI route + fact-gate integration + tests/test_violations.py |

## Handoff
Applied: yes, 2026-07-31 — all 5 edits (4 html + 2 css lines), user-approved at the apply gate. Post-edit sweep clean; 3 cards + both fork-lead lines confirmed on the live local server. Layout note for design panel: fork now 3-across on desktop (one-line CSS) — sanity-check mobile stacking and tap-target size.

## Needs /legal-team
none new
