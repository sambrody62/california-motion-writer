# How-it-works section unification — Design Panel 2026-07-31

Mode: discussion (element-level, screenshot-driven) | Experts: all 6 | Trigger: owner — "this seems disjointed" (rendered section screenshot)
Builds on: copy-panel layout flag in copy/drafts/2026-07-31-fork-third-path.md (3-across fork was a one-line CSS patch pending design review)

## Diagnosis (three causes, from the rendered screenshot)
1. **Uneven card interiors** — 5–9-word headlines at one-third page width wrapped 2–3 lines; hints 2–4 lines; three densities, ragged edges, a stranded one-word line. Equal boxes, unequal insides → reads as rendering accident (Krug).
2. **Orphaned connective lines** — the two lead-ins were styled smallest + lightest on screen (muted gray) while doing the section's signpost work; the bridge floated equidistant between blocks, attached to neither (Gestalt proximity).
3. **Two visual species** — white outlined columns above, sage filled rows below; no shared color, shape, or rhythm (Walter). **Owner ranked this the primary problem.**

## Ruling — one species, two states
Choice rows and promise rows share one component grammar: full-width rows, 1.25rem radius, 1.125/1.25rem padding, 2.25rem solid-primary left circle badge (arrow glyph for choices, numbers for promises). The ONLY difference is fill: white + border + shadow = "pick me" (clickable), sage fill = "what happens" (informational). Sequence cue (choose → then) falls out of the badge pairing for free (Norman). Connective lines promoted to signposts: ink, 700, 1rem.

Implemented 2026-07-31: styles.css (.fork flex rows + .go badge + .fork-lead promotion; desktop 3-col override deleted — stacked on all viewports per mobile-first, Wroblewski), index.html (3 fork anchors restructured, badge aria-hidden, copy untouched).

## Dissent recorded
- Zhuo (smallest ship): delete the 3-col override + promote lead-ins, skip the badge restyle two days before human testing. Overruled by owner's two-species priority; badge reuses the existing .num pattern, so new-visual-idea risk is low.

## What holds — do not break
- White-vs-sage fill as the clickable/informational signal (don't tint fork rows sage).
- .steps rows unchanged — they were the best-designed block in the section; the fork converged to THEM.
- Copy exactly as the copy panel shipped it (2026-07-31 draft doc).

## Addendum (same day) — owner split the section in two
After seeing the unified rows, owner asked the deeper question: why are these together at all? Ruling (Norman's frame): two mental jobs — the cards ask her to ACT, the rows ask her to BELIEVE — so two sections:
- **Section A "the menu"** (`#how`, band-white): H2 = the promoted path line "Whatever's in front of you tonight, there's a path for it" + the three arrow-badge rows. No fourth "not sure" card — owner ruled the section's job is stating capabilities, and the triage-marketing version was declined (it would advertise the Wall-1 gameplan feature; that debate stays closed unless reopened with /legal-team).
- **Section B "the reassurance"** (cream): H2 = "Four steps between tonight and your finished motion" (now literally atop the four steps) + "Whichever you pick, here's what you can count on:" as lead-in — the cross-section glue. Step rows and copy untouched.
- Band rhythm preserved: story(soft) → A(white) → B(cream) → sample(white).

## Open
- Mobile spot-check at ~320px (badge + wrapped hint) — eyeball pending.
- Krug's standing item: 2 real-human tests of the full page before launch.
