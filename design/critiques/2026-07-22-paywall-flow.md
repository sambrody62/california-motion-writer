# Critique: Paywall flow — 2026-07-22

Mode: critique | Experts: Norman, Krug, Wroblewski, Holmes, Walter, Zhuo | Supersedes: none
Flow boundary: paywall trigger (MotionPreview / GuidedIntake 402) → PaywallModal → Stripe checkout (external) → BillingSuccess / BillingCanceled → return to motion or Dashboard | Verified: 2026-07-22

## Files read

| File | Lines | Notes |
|---|---|---|
| frontend/src/components/billing/PaywallModal.tsx | 1-67 (full) | offer modal |
| frontend/src/components/billing/BillingSuccess.tsx | 1-113 (full) | verify + poll + 3 phases |
| frontend/src/components/billing/BillingCanceled.tsx | 1-20 (full) | cancel return |
| frontend/src/components/billing/BillingButton.tsx | 1-52 (full) | dashboard entry |
| frontend/src/services/billing.ts | 1-38 (full) | API layer, isPaywallError |
| frontend/src/components/motion/GuidedIntake.tsx | 170-199 + greps | 402 trigger site |
| frontend/src/components/motion/MotionPreview.tsx | 90-118 + greps | 402 trigger site |
| frontend/src/App.tsx | route greps only | route map |
| app/services/stripe_service.py | grep: lines 89-93 | cancel_url feasibility check |

## Flow summary

A free user completes intake or requests a PDF; the gated endpoint returns 402; `isPaywallError` routes it to PaywallModal instead of an error state. Subscribe → Stripe hosted checkout → `/billing/success` (verify-session, then up to 5×2s status polls) → resume at the exact step via `return_to`. Cancel → `/billing/canceled` → dashboard only. Dashboard carries a status-aware BillingButton (Subscribe / Manage billing).

## What works — do not break

- BillingCanceled copy: "Nothing was charged. Your answers and drafts are still saved" (Walter)
- Success-path `return_to` resumes the user's exact step (Wroblewski)
- Honest activation-delay copy — no fake success (Walter)
- verify-session-primary + webhook-poll-fallback resilience (Zhuo)
- Full-width tap targets throughout; Stripe owns the payment form (Holmes, Wroblewski)
- 402-means-paywall-not-error routing, works for arraybuffer responses (Zhuo)

## Findings

All severities below are post-ruling (user settled three disputes 2026-07-22: C-3 major, C-7 major, C-10 major).

| ID | Sev | Lens | Location | Evidence | Recommended fix |
|---|---|---|---|---|---|
| C-1 | blocker | Holmes + Norman | PaywallModal.tsx:29-30 | `<div className="fixed inset-0 z-50 …">` — no dialog role, no aria, no focus mgmt, no Escape; zero `aria-` attrs in billing/ | `role="dialog" aria-modal aria-labelledby`; focus in on open, back to invoker on close; Escape + backdrop = "Not now". WCAG 2.1.1 / 2.4.3 / 4.1.2 (Level A, core path) |
| C-2 | major | Walter | PaywallModal.tsx:34-36 | `"One-time to get started, then $99/month while you need us."` — first-invoice total ($598) never shown before Stripe | State today's total in the modal, calmly, before the handoff |
| C-3 | major | Walter | PaywallModal.tsx:38-40 | guarantee is bullet 2: `"✓ 60-day money-back guarantee — no questions asked"` | Guarantee becomes the modal's lead line per settled marketing ruling (2026-07-22). User-ruled major over Zhuo's minor |
| C-4 | major | Norman | GuidedIntake.tsx:185-188 | `setShowPaywall(true); return;` — closing the modal leaves no notice or re-entry CTA (same shape at MotionPreview.tsx:103-105) | Persistent inline banner at both trigger sites (reuse IntakeNotices / MotionPreviewBanners pattern) with subscribe re-entry button |
| C-5 | major | Norman + Wroblewski | BillingButton.tsx:11-32 | `catch { // Portal unavailable; leave the dashboard as-is }` — silent click failure, no pending state, double-fire possible | Pending/disabled state during session creation + visible one-line error (reuse PaywallModal error pattern) |
| C-6 | major | Wroblewski + Norman | BillingCanceled.tsx:12-16 + app/services/stripe_service.py:93 | frontend: only CTA `to="/dashboard"`; backend: `cancel_url=f"{settings.FRONTEND_URL}/#/billing/canceled"` (static, drops return_to) | Append return context to cancel_url as success_url does; BillingCanceled offers "Back to your motion" with dashboard fallback |
| C-7 | major | Krug + Walter | GuidedIntake.tsx:183-188 | 402 fires at `processWithLLM` before any draft exists — user pays before seeing AI output | Watermarked preview before paywall (settled marketing tactic, 2026-07-22). User-ruled major defect over Zhuo's feature-slice framing; needs backend render path that doesn't leak the full draft |
| C-8 | minor | Krug | PaywallModal.tsx:52, BillingButton.tsx:47 | CTA `"Subscribe"` for a $499-today charge; dashboard button `bg-green-600` vs primary elsewhere | Action-truthful label ("Get started — $499 today"); one primary-button convention |
| C-9 | minor | Holmes | BillingSuccess.tsx:62-66 | activation spinner has no `aria-live` region | `role="status" aria-live="polite"` on the activating block (WCAG 4.1.3) |
| C-10 | major | Norman + Walter | BillingSuccess.tsx:98-100 | `"…contact support and we'll sort it out"` — no support link or email exists anywhere in the flow | Real mailto/support link in the error phase — the paid-but-locked moment is the highest-anxiety state in the product. User-ruled major over Zhuo's rare-path minor |

Verification pass: all cited spans re-read 2026-07-22; every quote matched verbatim; no findings dropped or corrected.

## Prioritized fix list

1. **C-1** — modal dialog semantics + focus management (S) — blocker, contained
2. **C-2** — today's-total line in modal (S)
3. **C-3** — guarantee to headline (S)
4. **C-6** — cancel_url carries return_to + "Back to your motion" (S; 1 backend line + 1 component)
5. **C-4** — post-dismiss inline banner at both trigger sites (S)
6. **C-5** — BillingButton pending + error states (S)
7. **C-10** — support mailto in activation-error phase (S)
8. **C-7** — watermarked preview before paywall (L; backend + frontend, own slice)
9. **C-8, C-9** — label/color convention + aria-live (S, batchable)

## Out of scope (parked)

- MotionPreview's unpaid-state content (what exactly renders pre-payment) — not read beyond the 402 path
- Dashboard layout and where BillingButton sits in hierarchy — component read, parent not
- Stripe checkout page itself (external) and customer-portal configuration
- GuidedIntake step UX (a full flow of its own — candidate for the next critique session)
- `llmFailed` fallback path copy (GuidedIntake.tsx:190-191) — adjacent to boundary, unread beyond the quoted span

## Assumptions register

| Assumption | Confidence | How to verify |
|---|---|---|
| First live invoice presents as $598 combined (verified in test mode 2026-07-18, per tasks/todo.md S13) | High | Live-mode checkout click-through at go-live |
| No responsive regressions on small screens (Tailwind mobile-first classes present, but no breakpoint handling observed in billing/) | Medium | Manual pass at 375px width |
| REACT_APP_SCHEDULING_URL will be set in prod (guided-session link renders only if present) | Medium | Check prod env config at deploy |
