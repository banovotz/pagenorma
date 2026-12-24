---
layout: article
title: Privacy Policy
permalink: /privacy/
description: Learn how pagenorma respects your privacy, handles your book translation projects, and protects your local data.
parent_title: pagenorma
parent_url: /
last_modified_at: '2026-12-24'
related: [/faq/, /support/, /contact/]
---

At **pagenorma**, we believe the texts and translations you work with belong to you. This Privacy Policy explains how pagenorma processes information when you use the application, including optional Google Docs import, AI-powered analysis features, and paid credit packs and subscriptions.

## 1. Information Stored on Your Device

pagenorma is designed to operate primarily in your browser.

- **Local project data:** Projects, source and translated text, glossary data, concordance indexes, settings, and related workspace data may be stored in your browser’s local storage or IndexedDB on your device. Where supported, pagenorma may request persistent browser storage to reduce the risk that the browser automatically removes this data.
- **No pagenorma manuscript-content server:** pagenorma does not operate a server that stores copies of your manuscript text, translations, glossary data, or concordance indexes.
- **Your control:** You can remove locally stored project data through the application where available, or by clearing pagenorma’s site data in your browser. Clearing site data may remove saved projects, settings, and your saved Hugging Face API key.


## 2. Google Integration

pagenorma uses Google services for authentication and optional document import.

### Account Authentication (Sign-In with Google)
If you choose to sign in to pagenorma using your Google account, we request basic profile scopes (`openid`, `email`, `profile`). 

This information is used strictly to authenticate your identity, create or manage your local user session, and display your basic profile information (such as your email address) within the application interface. 

We do not automatically use your personal profile data for marketing, nor do we share or sell it to third parties. If you explicitly opt in during sign-up or registration to receive promotional offers and marketing communications, we will send these updates to your email address. You can change your marketing preferences or opt out at any time directly from your user profile settings in the application.

### Google Docs Import

If you choose to import a Google Docs document, pagenorma requests the Google OAuth scope `https://www.googleapis.com/auth/documents.readonly`.

This permission allows pagenorma to read Google Docs that are available to the Google account you choose during authorization. pagenorma uses this permission only when you provide a Google Docs URL for import. It extracts the document ID from that URL and retrieves the document content through the Google Docs API so that it can be imported into your workspace or used in the analysis feature you selected.

pagenorma does not use this permission to create, edit, delete, share, organize, upload, download, or list your Google Drive files. It does not use Google Docs data for advertising or sell Google Docs data.

Google access tokens are stored only for the current browser session. You can disconnect Google Docs from pagenorma’s settings; disconnecting removes the locally stored access token and requests revocation of that token. You can also remove pagenorma’s access through your Google Account’s third-party access settings.

## 3. AI-Powered Analysis

When you choose an AI-powered feature, such as concordance support, glossary extraction, QA, commentary, or side-by-side verification, pagenorma sends the text necessary to perform that selected feature to an AI provider, depending on your plan:

- **pagenorma S:** the text is sent from your browser to the Hugging Face inference API using the API key or connection that you provide. The key is stored in your browser’s local storage on your device and is used to make Hugging Face API requests on your behalf. pagenorma does not operate a server that stores copies of text submitted to the Hugging Face API or copies of your Hugging Face API key. Handling, logging, retention, and use of information sent to the Hugging Face API are governed by the applicable Hugging Face API terms and privacy documentation (see <a href="https://huggingface.co/docs/inference-providers/en/security" target="_blank" rel="noopener">Hugging Face Security & Compliance</a>).
- **pagenorma QS:** the text is sent through pagenorma's protected server function to the Gemini AI model. The AI key is held on the server and is never in your browser. pagenorma does not store copies of your manuscript text; the text is transmitted only to generate the result you requested.

- **Purpose of processing:** pagenorma uses submitted text solely to produce the analysis, commentary, glossary extraction, thesaurus results, or verification that you request.
- **Please review** the applicable provider terms before submitting confidential, personal, or proprietary information.

pagenorma’s use and transfer to any other app of information received from Google APIs will adhere to <a href="https://developers.google.com/site-policies/acc-policy" target="_blank" rel="noopener">Google API Services User Data Policy</a>, including the Limited Use requirements.

## 4. Third-Party Services

pagenorma uses third party services when you choose the related optional features:

- **Google OAuth (Authentication):** To authenticate your user account and manage secure sign-in via Google Sign-In (`openid`, `email`, `profile`).
- **Google Docs API:** To authorize and retrieve content from the Google Docs document URL that you explicitly choose to import (`documents.readonly`).
- **Hugging Face API** to provide the AI-powered features that you choose to use on pagenorma S.
- **Google Gemini (via pagenorma's server function)** to provide the AI-powered features on pagenorma QS.
- **Stripe** to process credit-pack purchases and QS subscription payments, including recurring billing and the billing portal. We do not receive or store your full card details.

Google user data accessed by pagenorma is strictly used to provide user-facing features (account sign-in, text analysis, and interlinear text preview). We do not use Google Workspace data to train, develop, or improve AI/ML models. Any text processed via external AI infrastructure (such as Hugging Face's inference APIs) is handled with zero data retention for model training.

We do not sell or rent your personal information or manuscript content.

## 5. Monthly Quota Tracking & Fraud Prevention

To manage resource limits and prevent abuse of free monthly AI analysis allowances (such as repeatedly deleting and re-registering an account using the same email address), pagenorma retains a pseudonymized record of monthly feature usage tied to a cryptographic hash of your verified email address.

- **Purpose and Scope:** This record contains only the monthly usage counter and the pseudonymized hash. It is stored solely for rate limiting, anti-fraud prevention, and ensuring fair access to service quotas.
- **Retention Period:** Usage tracking data is retained strictly until the end of the current calendar month, after which monthly counters reset automatically.
- **Account Deletion:** If you delete your account, your personal information and profile data are removed immediately. However, the pseudonymized hash and remaining quota usage counter are retained until the end of that calendar month to prevent immediate account re-creation for quota bypass.

## 6. Subscription and Account Information

Core project tools are accessible under a free tier (**pagenorma S**) with a monthly AI allowance. Additional AI use is available through one-time credit packs or a **pagenorma QS** subscription, paid through Stripe. Your account record includes your credit balance, subscription status and billing history needed to provide these services. Subscription and refund terms are set out in the [Terms of Service]({{ '/tos/' | relative_url }}).

## 7. Changes to This Privacy Policy

We may update this Privacy Policy to reflect changes to pagenorma, our service providers, or applicable legal requirements. We will post the updated policy on this page and revise the “Last updated” date.