# Roadmap — Family Court Helper

**Goal:** Launch: paying CA parents generate filed-ready RFO/FL-320 packets — $697 installment pricing ($499 + 2×$99, then billing stops, access stays on), free drafting, watermarked sample preview, paywall on clean-PDF download.
**Last synced:** 2026-08-06 @ 30700d0
**Notion project:** https://app.notion.com/p/3ae4a805147e81c88e96e2085bc910dc
**Priority:** items carry P1–P27 work-order labels, mirrored as 01–27 name prefixes on the Notion board (P23–P27 assigned 2026-08-06).

## Now — recommended next

Top 3 per the /pm Next-3 rubric (dateless: gates-launch + long-lead + unblocks + ready; mix of ≥1 you / ≥1 Claude). Mirrored in Notion as Done status "Next up".

1. P22 Merge PR #14 + Stripe test-clock QA (Claude) — DONE 2026-08-06: merged + all 5 QA checks passed; 3 real bugs found and fixed (PRs #15/#16/#18). Deploy checklist (P7–P9) unblocked.
2. P23 Gate/defang the gameplan feature (Claude) — DONE 2026-08-06 (PR #17 merged): gated + ActionMenu replacement.
3. P2b County rules verification (YOU) — filing-info accuracy the first clients depend on; free, startable today.

## Code — pre-attorney fixes (from the 2026-08-04 self-audit; src: legal/attorney-review-packet/2026-08-04-02-upl-self-audit.md)

- [x] P23 · Gameplan Wall-1 fix — DONE 2026-08-06 (feat/p23-action-menu): AI gameplan gated behind default-off REACT_APP_GAMEPLAN_ENABLED (code kept intact for attorney Q6); replaced by ActionMenu — plain-language situation menu of published court info with selfhelp.courts.ca.gov citations, user picks the action; Dashboard "personalized action plan / determines exactly" copy rewritten (resolves the gameplan half of P25); "legal strategy" stripped from openai/vertex LLM prompts, dead analyze_case deleted, source-level guard test added. (notion: 3b44a805147e813aa76add8f24faeec6)
- [ ] P24 · Checkout consent checkbox (Wall 3 + ARL affirmative-consent prong): required ToS/billing acknowledgment in PaywallModal or Stripe consent_collection, with server-side acceptance record. (notion: 3b44a805147e81dc9fdedc7c568aafc1)
- [ ] P25 · Copy contradictions — gameplan half RESOLVED 2026-08-06 by P23 (gameplan gated off; Dashboard copy rewritten). Remaining: BillingCanceled.tsx still says "subscribe". (notion: 3b44a805147e81ebb2f1edc919344be3)
- [ ] P26 · Trust/accuracy fixes: standardize support@familycourthelper.com (in-app privacy page uses personal gmail; marketing site has NO contact email); website footer Privacy/Terms/Contact links are href="#"; soften in-app "no-data-retention" AI claim (or confirm ZDR with Anthropic); confirm at-rest encryption claim; no self-serve account deletion despite in-app implication. (notion: 3b44a805147e813e9fd4e9fb94d4073a)
- [ ] P27 · Ops docs: written refund SOP for the 60-day guarantee; scope script + disclaimers for the paid 1-on-1 session (Wall 5). (notion: 3b44a805147e813eb3fedd1c6c475430)

## Launch blockers — human (only you can do these)

- [ ] P2b · County rules verification (YOU) — check county_filing_info + county_local_rules rows against each county's live sources, then flip verified flags via SQL; Sacramento re-verify against live PDF (src: todo.md:437-443) (notion: 3b34a805147e819fa0edf32a986f2371)
- [ ] P6 · Staging deploy go-ahead — touches Render/Vercel/Supabase (src: todo.md:251) (notion: 3ae4a805147e817885bcee442942bf99)

## Deploy checklist (execute at deploy time, code complete)

- [ ] P7 · Stripe LIVE go-live (S15): sk_live + LIVE price IDs → Secret Manager; register LIVE webhook + whsec; **enable subscription_schedule.completed event on the LIVE webhook**; portal default config; dunning → cancel; FRONTEND_URL; verify trial+installment-schedule flow with test clocks first (src: todo.md:37-41, PR #14) (notion: 3ae4a805147e81839ee0fc95c89534e6)
- [ ] P8 · Supabase: private `evidence` bucket; SUPABASE_URL + SUPABASE_SERVICE_KEY env secrets; post-deploy upload smoke (src: todo.md:238-245) (notion: 3ae4a805147e817684c7fe4fca08ee38)
- [ ] P9 · ANTHROPIC_API_KEY + USE_CLAUDE=true in prod env (src: todo.md:249) (notion: 3ae4a805147e810991bec5c758dabc75)
- [ ] P10 · Embeddings backfill via ingest script --embed — needs Vertex-capable GCP creds; retrieval falls back to topic matching until then (src: todo.md:440-442) (notion: 3ae4a805147e816898f9db985b736481)
- [ ] P24 · County data at prod deploy: confirm prod DB has no stale county rows (seed is insert-only — if rows predate PR #20, wipe county_filing_info + county_local_rules so the corrected seed inserts); then flip flags: `UPDATE county_filing_info SET verified=1, process_steps_verified=1, last_reviewed='2026-08-06'; UPDATE county_local_rules SET verified=1;` (evidence: legal/county-verification/report/2026-08-06-summary-2.md; done on dev local.db 2026-08-06)

## Code — launch path

- [x] P22 · DONE 2026-08-06: PR #14 merged (437a5ec); full test-clock checklist passed (5/5 — $499-only first charge, capped schedule, exactly two $99 invoices, paid_in_full + access-stays-on, cancel-early). QA surfaced and fixed 3 live-API bugs: PR #15 (stripe>=15 objects aren't dicts — every checkout webhook 500ed), PR #16 (phases[iterations] removed from Stripe API — schedule modify rejected), PR #18 (stale-guard blocked retried capping/paid_in_full — uncapped-forever risk). Evidence: todo.md S20. (notion: 3b44a805147e81369a0adb977873a211)
- [ ] P11 · Panel smoke tests: legal-team A (paywall/checkout audit) + B (gameplan gating), marketing-team B (write path), copy-team hero headline --quick (src: todo.md:469, memory) (notion: 3ae4a805147e811fab91e4cb299459f0)
- [ ] P12 · Website v2 — style tiles first (src: todo.md:469, memory) (notion: 3ae4a805147e81c5a3acc0827df097f3)
- [ ] P13 · Demo video, now that preview-before-pay landed (src: todo.md:501) (notion: 3ae4a805147e81129ec1df07bf731fb0)
- [ ] P15 · "Exact court format" page-image toggle — owner-deferred 2026-07-30; needs PDF→image path, e.g. pypdfium2 (src: todo.md:497-498) (notion: 3ae4a805147e8137b58ffe5e821060d3)

## Code — quality & debt (not launch-blocking)

- [ ] P14 · CI infra debt: forms/*.pdf gitignored so CI can't run 31 PDF tests; docker health check fails — red on every main build since PR #5 (src: todo.md:449-452) (notion: 3ae4a805147e8124b0fad9b5eab01d8f)
- [ ] P16 · Deferred real-LLM fixes: resumeAnswers re-poisoning on resume, party-block templating, ex-parte alias, progress staging, Dashboard badge key (src: todo.md:393-396) (notion: 3ae4a805147e81d181a6ece5802b3cb2)
- [ ] P17 · Trust spec steps 4–5: Quick Exit hardening, microcopy pass (src: todo.md:339) (notion: 3ae4a805147e813d9cfef1a4f41b0e0c)
- [ ] P18 · 300-line rule: split llm_service.py (634) and documents.py (397) (src: todo.md:254, 182) (notion: 3ae4a805147e816d8b82c3b16eb3e474)
- [ ] P19 · Cleanup: dead services/main_local.py, Firebase root artifacts, dead /intake/rfo/* backend path (F2), cost counters → DB, docs rewrite (CLAUDE.md/README still describe GCP; actual deploy is Render/Vercel/Supabase) (src: todo.md:279, 296-298) (notion: 3ae4a805147e816d9c06ec20b5617f1b)
- [ ] P20 · Scanned-PDF OCR: Vision batch_annotate_files (ocr_service only accepts image bytes today) (src: todo.md:195-197) (notion: 3ae4a805147e810d9142e36b5876ce64)

## Deferred until first revenue (owner decision 2026-08-06)

- [ ] P2 · Attorney engagement — deferred: no budget pre-launch; first client revenue (~$697 covers most of a review) funds it. Keep "pending attorney review" notices on privacy/ToS until done. Deliverables unchanged: redlined privacy/ToS + written UPL/LDA opinion + Q&A guidance approval + ARL installment-disclosure check; packet ready in legal/attorney-review-packet/ (src: todo.md:250) (notion: 3ae4a805147e817bab56dd5382ef7d71)
- [ ] P3 · Google OAuth verification for gmail.readonly — test mode covers the first 100 users; submit when bandwidth allows (weeks-long clock) (src: todo.md:248, docs/GOOGLE_OAUTH_SETUP.md) (notion: 3ae4a805147e8120abf5e5a401e4d0f6)

## Later / expansion (explicitly not CA launch)

- [ ] P21 · Multi-state: MD before NY; add state dimension refactor before porting; MD/NY UPL research is expansion-blocking (src: memory 2026-07-30) (notion: 3ae4a805147e81568c00cac53911f8b7)

## Stale — confirm removal

- Phase 0/A–E unchecked boxes (todo.md:70-103) — superseded: the M1 review (todo.md:114-121) records all Phase A/B items shipped 2026-06-12; PDF proven, E2E covered by M5. Confirm and these stop being tracked.
- "Structured-JSON gameplan" in the deferred list (todo.md:395) — shipped in PR #11 (todo.md:462-463).

## Shipped (recent)

- 2026-08-06 P22: PR #14 merged + Stripe test-clock QA passed 5/5 ($499-only charge, cancel-capped schedule, two $99 invoices exactly, paid_in_full permanent entitlement, cancel-early revoke); 3 QA-found billing bugs fixed same day (PRs #15/#16/#18) — last code gate before deploy cleared
- 2026-08-04 Attorney-review prep complete: privacy policy + ToS drafts (legal/drafts/, 9 [ATTORNEY] flags, pending-review notices retained) and the 5-doc review packet (legal/attorney-review-packet/: cover, product description, seven-walls self-audit, Q&A guidance inventory, 16 questions presented)
- 2026-07-31 P1 familycourthelper.com registered (owner confirmed same day)
- 2026-07-31 P4 pricing decided: $499 + two monthly $99 installments, $697 cap, access stays on (owner decision)
- 2026-07-31 Installment pricing + sample-only preview implemented end-to-end — backend schedule/paid_in_full, app copy, website copy (PR #14, pending merge + Stripe test-clock QA)
- 2026-07-31 P5 resolved: "paywall gates drafting" website claim was already fixed by the Jul 28–31 copy passes (roadmap item was stale); pricing + sample framing refreshed in PR #14
- 2026-07-31 Preview-before-pay: free drafting, watermarked preview, paywall on download (PR #13)
- 2026-07-28 Stripe billing merged (PR #8); county rules DB + wiring (PR #9); paywall critique fixes C-1..C-10 (PR #10); deferred quality — gate placeholder fill, checker dedup, per-step saveDraft, structured gameplan (PR #11)
