# Website style guide — warm-institutional (2026-07-27)

Panel round 3 of design/principles/2026-07-27-website-design-review.md. User rulings: accent = institutional blue (Krug) · light-only at launch, token-first so dark mode is a later variables file (Zhuo).

## Color tokens
| Token | Value | Use |
|---|---|---|
| paper | #FAF8F4 | Page background (warm, never pure white) |
| surface | #FFFFFF | Cards, preview pane |
| ink | #1C1B18 | Headlines, body (≈13:1 on paper) |
| ink-secondary | #5C5A54 | Supporting text (≥4.5:1 on paper) |
| ink-muted | #8A8780 | Captions, footer legal (14px+ only) |
| accent | #1E4E79 | Primary buttons (white text ≈8.5:1), links |
| accent-hover | #163A5B | Hover/active |
| border | #E5E1D8 | Hairlines, card borders |
| success / warning / error | #2E6B4F / #8A5A00 / #9B2C2C | Sparing; red for errors ONLY — never urgency |

Rules: no gradients, no shadows beyond a single card elevation, no red anywhere except error states. Contrast per WCAG 1.4.3 verified on PAPER, not white.

## Typography
- Display: Source Serif 4 (variable), weights 400/600. Headlines only, never below 20px. (Lora = fallback candidate; test both in hero once, pick one, delete the other.)
- Body/UI: Public Sans (variable), weights 400/600. Everything else.
- Scale (mobile): hero 28/1.25 serif · h2 22/1.3 serif · h3 18/1.4 sans 600 · body 18/1.6 · small 14 · legal footer 12 minimum.
- Inputs ≥16px (iOS zoom). All sizes in rem; layout survives 200% zoom (1.4.4). Two families, two weights each — nothing else loads.

## Layout & spacing
8px grid. Section vertical padding 48–64px mobile. Body measure 65–70ch. Tap targets ≥44px; fork buttons ≥56px; sticky CTA bar 64px + safe-area-inset. Max content width ~680px single column on desktop (the site stays essentially phone-shaped; desktop gets margins, not new layouts).

## Components
- Primary button: solid accent, white text, 48px, radius 8px, ONE per screen, identical everywhere (learned signifier — Norman).
- Secondary: 1px ink outline, transparent. No ghost buttons for anything that matters.
- Links: accent + underlined, always.
- Focus: visible 3px ring (accent at 40%), 2px offset, on paper-checked contrast (2.4.7).
- Saved state: quiet persistent text "Saved just now" near the draft — not a vanishing toast.
- Cards: surface white on paper, 1px border, radius 12px.
- Watermark: honest stamp — 1.5px ink border, rotated ~-24°, uppercase "PREVIEW — NOT FOR FILING", ink at 45% opacity. Never a gray veil over the user's text.
- Trust row (guarantee, bar#, price): plain text chips, borderless or hairline — never badge/seal graphics (scam signal).

## Imagery & motion
No photography: no stock, no gavels, no families. The documents ARE the imagery — form thumbnails, the sample packet, the preview itself. Icons: one outline set (e.g. Tabler), 20–24px, functional only. Motion: essentially none; respect prefers-reduced-motion; no parallax, no scroll animation.

## Implementation
Tailwind (or CSS vars) with this file as the locked theme config — components consume tokens only; hand-set hex values fail review. Dark mode: deferred by ruling; structure tokens so it's a variables file later. Fonts self-hosted variable WOFF2, preloaded — target <100KB total font payload for courthouse wifi.
