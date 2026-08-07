# Attorney Review Packet — Family Court Helper
## 01 · Product Description (precise and honest)

**Date:** 2026-08-04 · Prepared by the founder (non-attorney). Factual description of the product as built, with file paths into the repository. This document makes no legal claims.

---

## 1. Who it is for and the core flow

California parents in custody disputes who are representing themselves. The flow:

Sign up → choose a path (file a Request for Order, respond to one, or enforce an existing order) → profile info auto-fills the forms → guided plain-English Q&A, one question at a time → an LLM formats the user's answers into motion sections → a deterministic "fact gate" strips anything the model invented → the user reviews the draft (watermarked opening sample visible free) → payment → clean, filing-ready PDF download → **the user prints, signs, files, and serves it themselves.**

## 2. What the product does

### 2.1 Guided Q&A intake
- Question text, placeholders, and help text are defined in a static JSON file, `rfo-questions.json` (repo root), served to the frontend by the backend intake service (`app/services/intake.py`, endpoint `/rfo/step/{step_number}` in `app/api/v1/endpoints/intake.py`).
- Frontend rendering: `frontend/src/components/motion/GuidedIntake.tsx`, `IntakeStepForm.tsx`, `QuestionField.tsx`, `IntakeNotices.tsx`.
- The questions collect the user's facts (current arrangement, changed circumstances, requested schedule, etc.). Representative guidance text is inventoried in packet document 03.

### 2.2 LLM formatting — how the model is instructed
- Live provider: Anthropic Claude API, via `app/services/claude_llm_service.py` (a smaller model for chat/classification, a larger model for drafting). Legacy/fallback services exist (`llm_service.py`, `vertex_llm_service.py`, `openai_llm_service.py`) but Claude is the live path when `USE_CLAUDE=true`.
- Every drafting call carries a hard-coded guardrail block (`claude_llm_service.py`, `UPL_GUARDRAILS`), verbatim highlights:
  - "You provide document preparation and legal information only, never legal advice."
  - "NEVER recommend a course of action. Do not write 'you should', 'I recommend', 'I advise', or 'your best option'..."
  - "ONLY use facts the user provided. NEVER invent facts, dates, names, events, or allegations. If required information is missing, insert a [TO BE COMPLETED] placeholder instead of guessing."
  - "NEVER predict what a judge or court will decide, or estimate chances of success."
  - "Do NOT cite any statute, rule of court, case, or courthouse address, except local rules explicitly provided in the prompt as VERIFIED LOCAL RULES."
- The model's job is to turn the user's intake answers into first-person declaration/motion prose in court format. It is prompted as a formatter of the user's words, not a content source.

### 2.3 The fact gate (deterministic, non-LLM)
`app/services/fact_gate/` — six sequential passes run on every generated motion section before it is stored (`gate.py: run_fact_gate`). No LLM involved; it is deterministic code:
1. **Markdown strip** — normalizes formatting to plain text.
2. **Authority strip** — removes legal citations (statutes, cases, rules) not in the verified local-rules set, plus courthouse/street addresses that don't match user input. User-facing correction message: "A legal citation was removed because it was generated automatically and could not be verified..."
3. **Placeholder fill** — fills bracketed placeholders from the user's stored profile (case number, county, party names).
4. **Party check** — corrects swapped petitioner/respondent labels against profile ground truth.
5. **Fact check** — every dollar amount, date, and child age in the output must match a value the user actually entered; unmatched values are replaced with `[TO BE COMPLETED]` and flagged.
6. **Flag scan** (flags only, no edits) — flags advice-sounding phrases ("you should," "I recommend") and invented quantifiers ("repeatedly," "multiple occasions") for user review, e.g.: "This sentence reads like legal advice, which this tool cannot give — consider rewording it to state facts only."
- Corrections are stored with each draft section (`MotionDraft.fact_check`) and surfaced to the user in the preview (`frontend/src/components/motion/MotionPreviewBanners.tsx`).
- Known caveat for counsel: the gate runs on **motion sections**. The chat-based "gameplan" feature's output does not pass through it (see §2.8 and packet document 02).

### 2.4 User review of the draft
- The user reviews the full draft section-by-section in `frontend/src/components/motion/MotionPreview.tsx` / `PreviewSections.tsx`. Each section has an "Edit" button that returns the user to that intake step to change their answers and regenerate.
- Users cannot inline-edit the generated prose directly; the editing path is re-answering their own questions.
- **Honest limitation:** there is currently no *affirmative per-section acceptance* (no "I approve this section" click that is recorded), and PDF export is not server-side blocked on review completion. Our internal rubric calls for that paper trail; it is not yet built. Flagged in documents 02 and 04.

### 2.5 Free drafting, watermarked sample, paywalled PDF
- Account creation, intake, LLM drafting, and preview are free.
- Before payment the user sees a **watermarked opening sample** of their actual motion — real pages built from their answers, overlaid "PREVIEW — not for filing" (`frontend/src/components/motion/PreviewSample.tsx`, `PreviewWatermark.tsx`).
- The clean, filing-ready PDF is paywalled. Server-side enforcement: `@require_active_subscription` (`app/core/entitlements.py`) gates only the PDF endpoints — `app/api/v1/endpoints/documents.py` (generate-pdf-sync, download) and `app/api/v1/chat_pdf.py`. Everything else is free. Unentitled requests get HTTP 402.
- Output PDFs are the official Judicial Council forms (FL-300 for RFO/enforcement, FL-320 for Response; supporting MC-030/FL-150/exhibits) filled with the user's content (`app/services/pdf_service.py`, `pdf_packet_service.py`).

### 2.6 County rules data
- Filing checklists, local-form lists, and mediation-model notes per county (Los Angeles, San Diego, Sacramento, Orange, Riverside seeded), from `data/local_rules/*.json` and a county database (`app/services/local_rules_service.py`, `county_seed.py`).
- Only rules marked `verified=True` are used in drafting context; the UI carries the warning: "County details shown here have not been verified against the court's current local rules. Always confirm requirements with the court before filing." (`frontend/src/components/motion/LocalRulesSection.tsx`).
- Generic fallback checklist links users to https://selfhelp.courts.ca.gov (`GenericFilingChecklist.tsx`).

### 2.7 Evidence uploads
- Users can upload files as exhibits; optionally connect Gmail (read-only OAuth scope) to import emails they explicitly select; import text-message threads. Services: `app/services/evidence_storage_service.py` (Google Cloud Storage / Supabase / local disk), `gmail_evidence_service.py` (tokens never persisted), `text_thread_service.py`, `exhibit_assembly_service.py`.
- Every imported item requires explicit user confirmation (`user_confirmed=True`) before it can appear in a PDF packet.
- Relevant to the privacy review: users are typing and uploading sensitive family material, including abuse allegations. The in-app privacy draft states content is never used to train AI models and is never sold — claims we need counsel to verify we can support (documents 03, 04).

### 2.8 The "gameplan" feature — described honestly
- A live, free, LLM-generated "Action Plan": the user describes their case; the frontend (`frontend/src/components/case/GameplanCreation.tsx`, prompt in `gameplanPrompts.ts`) asks the chat backend for output displayed as "Case Analysis," "Recommended Approach," "Required Court Forms," "Timeline," "Key Considerations," "Next Steps."
- The frontend prompt currently asks the model for, verbatim: "Create a comprehensive legal gameplan: analysis of my situation and rights, recommended legal strategy, which California court forms I need to file..." The dashboard copy reads: "Our AI creates a personalized action plan and determines exactly which California forms you need."
- This is the feature our own rubric identifies as the riskiest thing built, its output bypasses the fact gate, and its prompt conflicts with both our chat guardrails and our Terms draft. We present it to counsel as a candidate for removal or reduction to a neutral published-process checklist. Full treatment in document 02 (Wall 1) and document 04.

### 2.9 The 1-on-1 guided session
- The paid package includes "a 1-on-1 guided session to walk through the process together" (`frontend/src/components/billing/PaywallModal.tsx`; post-purchase scheduling link in `BillingSuccess.tsx` to an external scheduler).
- As of this packet there is no written protocol, script, or disclaimer set for these sessions, and no defined answer to who conducts them (currently: the non-attorney founder). We know human conversation is where advice lines get crossed; we need counsel's rules for this offering (documents 02 Wall 5, 04).

### 2.10 Support and chat
- There is **no user-facing chatbot** in the app (confirmed by tests, `frontend/src/components/__tests__/FlowSelectors.test.tsx`). The chat backend (`app/services/claude_chat_service.py`) is used for intent routing and the gameplan; its response prompt requires "informational only, never legal advice, never a recommendation between legal options."
- An emergency-resources page (`frontend/src/components/emergency/EmergencyHelp.tsx`) provides 911/DV-hotline pointers and links to the courts' own DVRO and ex parte self-help pages; it states "This tool does not generate DVRO forms."

## 3. What the product does not do

- **Does not file or serve anything.** The product ends at the PDF; the user files.
- **Does not select the form or remedy for the user** in the motion flow — the user chooses RFO / Response / enforcement. (Exception under review: the gameplan recommends forms; see §2.8.)
- **Does not predict outcomes** or estimate chances; copy repeatedly says no one can promise what a judge decides.
- **Does not add facts.** Prompt-level instruction plus the deterministic gate; anything unmatched becomes `[TO BE COMPLETED]`.
- **Does not cite legal authority** in generated documents except county rules marked verified.
- **Does not provide attorney review** of any document; the in-app terms draft limits any review to completeness and consistency.
- **No human advice channel:** support policy (per our internal rubric) is a canned refusal that redirects legal questions to the court self-help center — the guided session in §2.9 is the surface that needs counsel-defined rules.

## 4. Money flows (exact)

**Price:** $499 at checkout, then exactly two monthly $99 charges. $697 total, then billing stops automatically; access continues indefinitely afterward. Marketed with a 60-day money-back guarantee and online cancellation.

**Implementation** (`app/services/stripe_service.py`, `stripe_installments.py`, `app/models/subscription.py`, `app/core/entitlements.py`):
1. Checkout: Stripe Checkout session, `mode="subscription"`, two line items — a $499 one-time setup price charged immediately and a $99/month recurring price — with `trial_period_days: 30`, so the first $99 lands ~day 30 and the second ~day 60.
2. On `checkout.session.completed`, the backend attaches a Stripe **subscription schedule**: after the trial phase, exactly 2 iterations of $99, then `end_behavior: cancel` — the subscription cancels itself. There is no path to a third $99 charge.
3. On `subscription_schedule.completed`, the backend sets `paid_in_full=True`: a permanent entitlement independent of subscription status.
4. Entitlement rule: `paid_in_full` OR status in {active, trialing, past_due}. Failed payments mark past_due (Stripe dunning) without cutting access.
5. Cancellation: "Manage billing" button on the dashboard (`frontend/src/components/billing/BillingButton.tsx`) → backend `POST /billing/portal-session` (`app/api/v1/endpoints/billing.py`) → Stripe's hosted billing portal, which offers self-serve cancel at period end. No phone call, no human gate.
6. Refunds / 60-day guarantee: **manual only.** There is no refund code; the guarantee is honored by the founder via the Stripe dashboard on email request. The public promise is "email us within 60 days of your first payment and we'll refund it in full."
7. Disclosure at checkout: the pre-checkout modal (`PaywallModal.tsx`) states "Today: $499. Then two monthly payments of $99 — $697 total, and billing stops automatically. Your access stays on." The Stripe Checkout session itself passes **no** custom consent language (no `consent_collection`, no `custom_text`, no required checkbox) — a gap we flag for the ARL review (documents 02 Wall 6, 04).

**Characterization:** economically an installment plan with a hard cap, implemented on subscription rails (recurring charges to a stored card). We assume renewal-law rules apply and ask counsel to confirm the disclosure/consent/cancellation surfaces (per our 2026-07-27 research, to be verified by counsel).

## 5. Current status

Pre-launch, pre-revenue. Domain registered; website built (`website/index.html`); billing implemented in Stripe test configuration; privacy/terms drafts in progress in `legal/drafts/` with in-app drafts marked "Draft pending attorney review." This attorney review is on our launch-blocker list; we will not launch without deliverables 1–4.
