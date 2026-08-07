# Copy: Pricing + guarantee section — 2026-07-28

> **Walls-checked, not legal clearance.** Copy in this document was swept against the product's
> banned-language rubric ([legal/2026-07-27-upl-seven-walls.md](../../legal/2026-07-27-upl-seven-walls.md), Wall 2)
> on 2026-07-28 by /copy-team, an AI persona panel. A PASS is a language sweep only; /legal-team review
> and real counsel own legal clearance. The written California attorney opinion remains a launch blocker;
> nothing here substitutes for it. Items marked FLAG require /legal-team before publishing.

Mode: write | Experts: all 5 | Lead: Wiebe (pricing = her seat) | Supersedes: none
Surface: website/index.html:113-133 | Reader: hot — checking for the trap | Action: click "Start my motion — free to try"
Constraints honored: Wall 6 (copy = operational reality), Lindsay PRIORITY guarantee fix (executed), term rule

## Session decisions (owner, 2026-07-28 — load-bearing)
1. **Pricing model: $499 setup + $99/month stays** (matches built Stripe billing). "One price" / "no subscription" copy removed site-wide. Research's contrary evidence noted and overruled by owner.
2. **Guarantee: 60-day money-back** (matches app paywall copy). "Refund before download" terms replaced.

## Chosen copy
H2: What it costs — all of it
Price: $499 · note: "to start, + $99/month while you work on your motion. Cancel the month you're done — two clicks, no phone calls."
Bullets (unchanged): court-ready motion · county checklist and service steps · revisions until you file · preview everything before paying
CTA (unchanged): Start my motion — free to try
Guarantee box: **The 60-day money-back guarantee** — "If it's not right for you, email us within 60 days of your first payment and we'll refund it in full — no questions, no hoops, no 'retention specialist.' One thing we want to be clear about: this is a promise about your money, not your case. No one can guarantee what a judge decides — walk away from anyone who says otherwise."
Fee-waiver line (unchanged — what works, do not change)

## Consistency batch (same ruling, other surfaces)
| Location | Current | Fix |
|---|---|---|
| index.html:7 (meta) | "$499 once." | "$499 to start." |
| index.html:33 (hero micro) | "$499 once, only when you're ready to file · money-back guarantee" | "$499 to start + $99/month · cancel anytime · 60-day money-back guarantee" |
| index.html:107 (options card) | "Family Court Helper — $499" | "Family Court Helper — $499 + $99/mo" |

## Variants considered
| # | Variant | Persona | Walls | Status |
|---|---|---|---|---|
| Note-A | cancel framing ("cancel the month you're done") | Wiebe | PASS | **chosen** |
| Note-B | full disclosure ("first payment $598") | Ogilvy | PASS | not chosen — Ogilvy's dissent: $598 disclosure now rests on checkout alone |
| Note-C | anchor ("retainer down the street starts at $5,000") | Brunson | PASS (lightest disclosure) | not chosen |
| G1 | Lindsay clarity line verbatim | facilitator | PASS | not chosen |
| G2 | warmer, "email us" path named | Handley | PASS | **chosen** |
| G3 | tightest | Ogilvy | PASS | not chosen |

## Walls check
| Item | Verdict | Note |
|---|---|---|
| ~~"no subscription"~~ / ~~"One price. The whole price."~~ | WITHDRAWN | False under the kept billing model — Wall 6 |
| ~~"sleep-on-it guarantee"~~ | WITHDRAWN | Lindsay PRIORITY: bare "guarantee" reads as outcome promise |
| "$99/month" recurring copy | PASS + FLAG downstream | Page discloses clearly; ARL/ROSCA surface is LIVE again — checkout disclosure/consent/cancel needs /legal-team |
| "two clicks, no phone calls" | PASS | Stripe customer portal cancel, built + E2E tested (tasks/todo.md S13) |
| 60-day refund copy | PASS | Must match refund operations exactly (manual via dashboard — confirm 60-day window honored in practice) |

## Claims and sources
| Claim | Label | Source |
|---|---|---|
| $499 + $99/mo billing as built | VERIFIED | tasks/todo.md S14/S13 (Stripe E2E) |
| 60-day money-back | VERIFIED | Owner ruling this session; matches PaywallModal copy (S9) |
| Cancel via portal | VERIFIED | S13 E2E (API cancel → re-lock) |
| FW-001 fee waiver | VERIFIED | outline:70 |

## Handoff
Applied: yes, 2026-07-28 — all 7 edits (section + consistency batch), user-approved at the apply gate. Post-edit sweep clean; price claims consistent site-wide.
**Matching fix needed elsewhere (separate surface):** app PaywallModal copy must confirm 60-day guarantee + new pricing framing match this page exactly.

## Needs /legal-team
- **ARL/ROSCA surface re-opened** by keeping the subscription: pre-purchase renewal disclosure, affirmative consent, confirmation email, cancel-as-easy-as-signup — checkout flow needs a /legal-team pass (walls doc Wall 6 assumed flat pricing).
- Refund operations must honor the 60-day window exactly as stated (manual dashboard refunds today).
