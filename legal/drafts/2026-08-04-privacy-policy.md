# Privacy Policy — Family Court Helper

> **DRAFT — pending review by a California-licensed attorney.** This draft reflects our intended and actual practices as built in code on 2026-08-04. It must be reviewed and finalized by a licensed California attorney before it replaces the in-app page at /privacy. The in-app page keeps its pending-review banner until then.

**Draft date:** August 4, 2026
**Applies to:** familycourthelper.com and the Family Court Helper application
**Contact:** support@familycourthelper.com

---

## The short version

You are describing some of the hardest parts of your life. We treat it that way.

- Your answers are **encrypted in transit**.
- Your information is **never sold**.
- Your information is **never shared with the other side** in your case.
- Your documents, answers, and evidence are **never used to train AI models**.
- Email **support@familycourthelper.com** and we will delete your account and your data — promptly, no questions asked.

Everything below is the detail behind those promises.

## What this service is

Family Court Helper is self-help software that helps parents prepare California family court documents. It provides document preparation and legal information only — not legal advice. It is not a law firm, and using it does not create an attorney-client relationship. (Our Terms of Service explain this fully.)

## Information we collect

We collect only what you give us to prepare your documents and run your account:

- **Account information:** your email address, name, and password (stored as a secure hash — we cannot see your password).
- **Case and party details** you enter into your profile and intake answers — names, dates, addresses, court and case information, and your description of what happened.
- **Evidence you choose to add:** typed text and uploaded files. We accept images (PNG, JPG), PDFs, and text files. This can include photos, screenshots of messages, and documents you were served with.
- **Payment records:** payments are processed by Stripe. **Your card number never touches our servers.** We keep only your Stripe customer reference, what you paid, and your payment status.
- **If you connect Gmail** (an optional feature that is off at launch — see the Gmail section below): only the emails you explicitly select for import.
- **Basic technical data** needed to run the service, such as request logs. We deliberately keep names, case details, and other personal information **out of our server logs**.

We do not use advertising trackers, ad pixels, or third-party analytics on our website or in the app.

## Sensitive information — how we treat it

Your intake answers and evidence describe your family, your children, and your legal matters. Under California law (CCPA/CPRA), this kind of information counts as **sensitive personal information**. We treat all of your case content as sensitive:

- We use it **only** to prepare your documents and operate your account. Nothing else.
- We do not use it for advertising, profiling, or any secondary purpose.
- We do not sell it or share it — with anyone, for any reason, except the service providers listed below who process it on our instructions.

[ATTORNEY: Because we use sensitive PI only to provide the service the user asked for, we believe the CPRA §1798.121 "Limit the Use of My Sensitive Personal Information" link is not required. Please confirm this reading and whether any notice-at-collection language is still needed.]

## How we use your information

Your information is used solely to:

1. Generate the court documents you direct us to prepare;
2. Operate your account (login, saving drafts, support, billing status);
3. Meet our legal obligations (tax and payment records).

**We never use your content — documents, intake answers, chat transcripts, or evidence — to train AI models.** Neither do the AI providers we use (see below).

## AI drafting — what the AI sees

When the software formats your answers into a document, your text (and, if you upload screenshots for reading, the screenshot images) is sent to **Anthropic's Claude API** for processing. Anthropic does not use data sent through its API to train its models. The AI works only from the facts you provide; it does not add facts of its own.

[ATTORNEY: Confirm the exact data-retention position with Anthropic before finalizing. Anthropic's standard API terms do not train on customer data, but API inputs may be retained briefly for abuse prevention unless a zero-data-retention arrangement is in place. Our current in-app privacy page claims "no-data-retention terms," which is stronger than we have verified. This draft claims only "not used for training" until ops confirms.]

## Who processes your data (service providers)

We use a small number of service providers to run Family Court Helper. Each one processes your data only to provide its service to us:

| Provider | What it does | What it handles |
|---|---|---|
| **Supabase** | Database and file storage | Your account, answers, drafts, and uploaded evidence (stored in a non-public bucket) |
| **Render** | Hosts our backend server | Processes your data in memory to run the app |
| **Vercel** | Hosts our web app | Serves the website and app pages to your browser |
| **Anthropic** | AI drafting (Claude) | Your answers and evidence text/screenshots during drafting; not used for training |
| **Stripe** | Payments | Your card and billing details — these never touch our servers |
| **Google** | Optional Gmail import and image text-reading (both **off at launch**) | Only if and when these features are enabled — see below |

We do not sell or share your personal information with anyone else. If we ever add a provider, we will update this policy first.

## Gmail access (optional — off at launch)

Connecting Gmail is optional, and this feature is not yet turned on. When it is available: we request **read-only** access and use it strictly to find emails relevant to your case so you can select them as evidence. We do not read, store, or transmit any email you do not explicitly select to import. Imported emails are saved as unconfirmed evidence and are never included in a filing until you review and confirm them. You can disconnect Gmail at any time. Our use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

If we enable text-reading (OCR) of uploaded images, the image is processed by Google Cloud Vision solely to extract its text for your evidence. This feature is also off at launch.

## The other side, and legal demands

We will never voluntarily share your information with the other party in your dispute. The other party may attempt to subpoena your data. We require a valid court order before responding, will notify you beforehand unless legally barred from doing so, and produce only the minimum required.

[ATTORNEY: Confirm we can honor "valid court order + prior notice" in all cases, and tighten the wording for situations where notice is legally prohibited or a subpoena alone compels production.]

## Security

- All data is encrypted **in transit** (TLS) and **at rest** in our database and file storage.
- Uploaded evidence lives in **non-public storage** reachable only through your authenticated account.
- Sign-in uses secure, expiring session tokens (JWT).
- We keep personal information **out of our server logs**, and database query logging is disabled in production.
- Payment card data is handled entirely by Stripe and never stored on our systems.

No system is perfectly secure, but we build as if your ex-partner's attorney will one day look for a way in.

## If there is a breach

If a security breach affects your unencrypted personal information, we will notify you without unreasonable delay, consistent with California's breach notification law (Civil Code §1798.82), and tell you what happened, what data was involved, and what we are doing about it.

## How long we keep your data

- **Active accounts:** we keep your data while your account is active, so your drafts and documents stay available to you.
- **Inactive accounts:** deleted after 24 months of inactivity, with an email warning to you first.
- **When you delete:** email support@familycourthelper.com (or use your account settings) and we begin promptly. Deletion removes your motions, drafts, chat history, and evidence — including uploaded files — within 30 days. We keep only what tax and payment law requires us to keep (billing records, which contain no case content).

## Your California privacy rights (CCPA/CPRA)

You have the right to:

- **Know and access** the personal information we have about you, and get a copy in a portable format;
- **Delete** your personal information;
- **Correct** inaccurate personal information;
- **No sale, no sharing:** we do not sell your personal information or share it for cross-context behavioral advertising — so there is nothing to opt out of, but the right is yours regardless;
- **Limit sensitive personal information use:** we already use it only to provide the service you asked for;
- **Non-discrimination:** we will never treat you differently for exercising any of these rights.

To exercise any right, email **support@familycourthelper.com**. We will confirm the request came from you (usually by verifying the email on your account) and respond within 45 days. You may also use an authorized agent.

[ATTORNEY: At launch we likely fall below the CCPA's business thresholds (revenue/volume). This draft voluntarily extends CCPA/CPRA rights to all users regardless. Confirm this framing — "we honor these rights whether or not the law requires us to" — and whether any threshold-based caveat is needed.]

## Children

Family Court Helper is for adults. You must be 18 or older to use it. We do not knowingly collect information directly from children. Because this is a family court tool, information **about** children naturally appears inside the case content that you, the parent, provide — we treat that content with the sensitivity described above, and it is used only to prepare your documents.

## Changes to this policy

If we change this policy, we will update the date at the top and, for meaningful changes, email you before the change takes effect. We will never change the core promises — no selling, no sharing with the other side, no AI training on your content — without your consent.

## Governing law

This policy is governed by the laws of the State of California.

## Contact

Questions, requests, or concerns: **support@familycourthelper.com**

---

*This draft reflects our intended practices and must be reviewed and finalized by a licensed California attorney before public launch.*
