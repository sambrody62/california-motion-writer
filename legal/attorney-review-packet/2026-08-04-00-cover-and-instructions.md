# Attorney Review Packet — Family Court Helper
## 00 · Cover Letter & Engagement Instructions

**Date:** 2026-08-04
**Prepared by:** Sam Brody, founder (sambrody34@gmail.com) — non-attorney
**Product:** Family Court Helper (familycourthelper.com) — self-help software for California parents preparing family-court custody motions

---

## What this packet is — and is not

This packet is **preparation material assembled by the founder to make an attorney's review efficient**. It describes the product as built, inventories the user-facing language, and frames the questions we need answered.

**Nothing in this packet is legal advice or a legal opinion, and nothing in it should be treated as one.** Where we cite legal propositions (e.g., about B&P Code §6400 et seq., the LegalZoom position, or California automatic-renewal law), those come from our own internal research dated 2026-07-27 and are flagged throughout as **"per our 2026-07-27 research, to be verified by counsel."** We are non-lawyers who did homework; the purpose of this engagement is to have that homework checked and replaced with your professional judgment.

## The product in one paragraph

Family Court Helper is self-help software. A California parent in a custody dispute answers guided plain-English questions; an LLM formats *their own stated facts* into California family-law motion documents (RFO / Response / enforcement) on official Judicial Council forms; a deterministic "fact gate" strips anything the model invented (facts, dollar amounts, dates, legal citations); the user reviews the draft; and after payment the user downloads a clean, filing-ready PDF, which *they* file themselves. Drafting and a watermarked opening sample are free; the clean PDF is behind a $697 total price ($499 + two monthly $99 installments that stop automatically). Full detail in document 01.

## The four deliverables we are asking for

1. **Privacy Policy and Terms of Service sign-off.** Drafts are being written separately in `legal/drafts/` (to be furnished; the current in-app draft text, marked "Draft pending attorney review," lives at `frontend/src/components/legal/Terms.tsx` and `PrivacyPolicy.tsx`). We need review, revision as required, and written approval of the final texts before launch.

2. **A written opinion on UPL / LDA exposure.** Specifically: whether operating this software, unregistered, for compensation, is defensible under California's legal-document-assistant statute (B&P §6400 et seq., per our 2026-07-27 research, to be verified by counsel) and California UPL law; whether the LLM's active drafting changes the analysis relative to precedents like LegalZoom; and if registration or restructuring is required, what specifically must change. Our internal self-audit (document 02) and questions (document 04) are organized to make this efficient. This opinion is a launch blocker for us — we will not launch without it.

3. **Approval of the in-app Q&A guidance text.** Per our 2026-07-27 research (to be verified by counsel), the §6400-family framework protects "general published factual information written or approved by an attorney." We currently satisfy neither half for our self-written guidance text. Document 03 inventories every location of user-facing guidance text with representative excerpts so you can review and approve (or require rewrites of) that corpus, and documents how future edits are controlled so approval stays meaningful.

4. **Confirmation the billing disclosures comply with California automatic-renewal law.** The price is a capped installment plan, not an open-ended subscription — $499 at checkout, then exactly two monthly $99 charges via a Stripe subscription schedule that cancels itself ($697 total; access continues afterward; 60-day money-back guarantee; online cancellation). Because it still involves recurring charges to a stored card, we assume ARL-style disclosure, affirmative-consent, confirmation, and easy-cancellation rules apply (per our 2026-07-27 research, to be verified by counsel), and we want the checkout, site, and email surfaces checked against them. Current billing copy and implementation facts are in documents 01 and 04.

## Suggested scope and fee framing

We propose a **flat-fee, bounded review** rather than open-ended hourly work:

- **In scope:** the four deliverables above, based on the materials in this packet plus the `legal/drafts/` documents; one revision round on privacy/terms; a written opinion letter on deliverable 2; a marked-up approval (approve / revise / remove per item) on deliverable 3; a short written memo on deliverable 4. We can provide a live product walkthrough and repository access on request.
- **Out of scope (unless separately agreed):** LDA registration filings, multi-state analysis (we have separate research on Maryland/New York expansion), litigation, trademark, corporate matters, ongoing compliance monitoring.
- We expect the packet to substantially reduce your discovery time: the product surfaces are already inventoried with file paths and verbatim quotes, and the open issues are already framed as numbered questions. We would rather pay for judgment than for excavation.
- We are also interested, as a separate conversation, in an ongoing arrangement for periodic re-approval of guidance-text changes (see document 03, "How updates are controlled") and in whether counsel would permit being named on the site with State Bar number — our trust research found a named, Bar-verifiable attorney is the single strongest trust signal in this market (per our 2026-07-27 research; entirely counsel's choice).

## Honesty commitments for this engagement

- Document 02 contains our internal self-audit. Its conclusions are **our own assessments, offered for validation** — none is a legal conclusion, and we expect some to be wrong. Where the product currently *contradicts* our own internal rubric, we say so plainly rather than papering over it (see the red-flag summary at the top of document 02).
- We have not launched. Billing is implemented but the product is pre-revenue. Changes counsel requires are cheapest now.

## Packet index

| # | File | Contents |
|---|---|---|
| 00 | `2026-08-04-00-cover-and-instructions.md` | This document — engagement, deliverables, scope |
| 01 | `2026-08-04-01-product-description.md` | Precise description of what the product does and does not do, including all money flows |
| 02 | `2026-08-04-02-upl-self-audit.md` | Self-audit against our internal "seven walls" UPL rubric; red-flag summary; questions raised |
| 03 | `2026-08-04-03-qa-guidance-inventory.md` | Inventory of all user-facing guidance text: locations, excerpts, update control |
| 04 | `2026-08-04-04-questions-presented.md` | Numbered questions requiring written answers |

**Companion materials in the repository** (available on request): `legal/2026-07-27-upl-seven-walls.md` (our internal rubric), `design/research/2026-07-27-website-research-brief.md` (our market/regulatory research brief — source of every "per our 2026-07-27 research" citation), `legal/drafts/` (privacy/terms drafts, in progress), the full source code.
