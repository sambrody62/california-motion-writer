# Design panel — website outline review (2026-07-27)

Mode: discussion (2 rounds) · Panel: Norman, Krug, Wroblewski, Holmes, Walter, Zhuo
Inputs: design/website-outline.md · design/research/2026-07-27-website-research-brief.md · founder fear list
Supersedes: nothing (first website-design session). Prior related: design/critiques/2026-07-22-paywall-flow.md (blocker still unfixed — inherited below).

## Principle (ruled)
The site must feel like the opposite of both things the visitor fears — the anonymous scam and the billing-trap legal-tech company — on a phone, at midnight, through tears.
Visual voice ruling: **warm-institutional** — calm, court-credible layout and palette; serif editorial headlines and a human voice in copy. Not "almost boring" (Krug), not consumer-cute.

## User rulings this session
1. **Preview gap → change the product.** Site promise "see your actual motion before you pay" vs. app reality (paywall gates LLM drafting, per tasks/todo.md S4) = model contradiction (Norman). Ruling: users generate a watermarked, non-downloadable draft BEFORE paying; paywall moves to download/clean copy. Product work — see "Preview product change" below.
2. **Recognition section = short emotional beat above the proof** (Walter over Krug): 2–3 sentences + the 90% stat, then straight to sample.
3. **Launch media = V1 demo video only.** Step loops + founder video are fast-follows.
4. **Visual voice = warm-institutional** (above).

## Consensus (do not break)
- Fear-mapped section structure works; conversion core = hero, sample packet, price block, FAQ (Zhuo).
- Price + guarantee on screen one; "free to preview" stated in hero CTA so the model is set early.
- Fork ("ask" vs "got served") before the steps; big tap targets; no account creation before first value (Wroblewski).
- Comparison = stacked cards, never a table on mobile.
- Preview renders as native HTML sections (accessible: WCAG 1.4.10 reflow, 1.4.4 resize), with "exact court format" page-image toggle; PDF-embed rejected.
- Watermark copy teaches the model: "PREVIEW — not for filing" — never "UNPAID"/locked framing (Norman/Walter).
- Draft persistence across sessions is part of the trust mechanic; returning users find their motion waiting.
- No anti-screenshot DRM engineering (Zhuo).
- No stock photos, gavels, fake families, countdowns, urgency widgets (Krug + scam-signal research).
- Preview moment gets one quiet beat ("This is your motion. Read it through.") before any pay button (Walter).
- Sticky bottom CTA after hero scrolls away; single repeated primary CTA.
- Guarantee physically adjacent to the price; fee-waiver dignity line kept.
- Videos captioned (WCAG 1.2.2); contrast 1.4.3 holds even with muted palette ("muted ≠ faint" — Holmes); ~grade-6 reading level.

## Disagreements
| Question | Positions | Status |
|---|---|---|
| Recognition length/position | Krug: cut to 1 line, proof first · Walter: short beat above proof | **User-ruled: Walter** |
| Visual voice | Krug: almost boring/government-adjacent · Walter: warm-institutional | **User-ruled: warm-institutional** |
| Intake-handoff screen in site outline scope | Wroblewski: yes, the form is the product · Zhuo: app scope | Open — handoff screen should be designed with the preview change |
| Spanish-language launch | Holmes: exclusion decision, make consciously · Zhuo: post-launch, record it | Open — parked, recorded here |

## Preview product change (scoping note — not yet sliced)
Move paywall gate from LLM drafting → download/clean copy. Includes: watermarked HTML-native preview render, draft persistence + return signifier, gate copy stating exactly what $499 buys, and the UNFIXED modal a11y blocker from 2026-07-22 paywall critique rides along. Success metric: preview→payment conversion. Explicitly out: DRM/anti-screenshot.
UPL note (flagged, not resolved): pre-pay preview strengthens self-direction posture (user reviews/approves before any money) — consistent with seven-walls rubric.

## Facts vs assumptions
- VERIFIED: paywall gates LLM drafting + PDF export (tasks/todo.md S4/S13, this repo).
- VERIFIED: paywall a11y blocker unfixed (design/critiques/2026-07-22-paywall-flow.md; MEMORY.md).
- VERIFIED: 90%/70–80% self-rep stats + scam-signal findings (research brief, sourced).
- ASSUMPTION: hero headline converts — test with 3 users, 5-second test (Krug; not yet run).
- ASSUMPTION: video engagement claims (loops > autoplay) — directionally supported, not cited to a study in-session.
- ASSUMPTION: heavy Spanish-speaking LEP share of CA self-help users — verify with Judicial Council language-access data before deciding launch languages.

## Artifacts
- Phone-first wireframe rendered in-session (visual widget, 2026-07-27): 9 sections + sticky CTA + annotations. Rebuild target for the real site.
- Open questions carried: final price ($499 shown in wireframe; $499/$599/$699 undecided) · founder story in/out · guarantee exact terms · hero headline variants · Spanish scope · intake-handoff screen design.
