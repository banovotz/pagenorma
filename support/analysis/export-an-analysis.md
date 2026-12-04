---
layout: support-article
title: Export an analysis to Word or Google Docs
description: Download a saved analysis as a DOCX file or create a Google Doc with the translation and the AI comments attached.
category: AI Translation Analysis
category_slug: analysis
permalink: /support/analysis/export-an-analysis/
nav_order: 6
tags: [export, DOCX, Word, Google Docs, comments]
applies_to: [pagenorma S, pagenorma QS]
last_modified_at: '2026-12-04'
related: [/support/analysis/read-the-side-by-side-view/, /support/analysis/manage-saved-analyses/, /support/connections/connect-google-docs/]
---

You can take a saved analysis out of pagenorma, together with its commentary, and work on it in Word or Google Docs.

## Export an analysis

1. Open **Translation Analyses** and click **Open Analysis** on the analysis you want.
2. Above the Commentary column, click **Export**.
3. Choose one of the options:

| Option | What happens |
|---|---|
| **Download DOCX** | Saves a `.docx` file to your computer. Open it in Word, LibreOffice or Google Docs. |
| **Create Google Doc** | Creates a new document in your own Google Drive and opens it in a new tab. |

## What the exported file contains

- The full translation text, split into readable paragraphs.
- Every AI note as a real comment, attached to the phrase or paragraph it refers to.
- The analysis provider as the comment author, such as pagenorma S or pagenorma QS.
- A title in the form *Book title with commentary*. The DOCX file uses the same name.

The export is not a new analysis: it does not use your allowance and it does not change the saved analysis.

## Create a Google Doc

1. Choose **Create Google Doc**.
2. Sign in to Google if asked, and allow pagenorma to create the document.
3. The new document opens in a new tab. A message shows its link and a **Copy link** button.

The document belongs to the Google Account you signed in with. pagenorma asks only for access to files it creates or that you pick, not your whole Drive. The sign-in lasts for the browser session; to remove it, use **Settings → Private Google Docs → Sign out**, as described in [Connect Google Docs]({% link support/connections/connect-google-docs.md %}).

## Received analyses

When you open a shared, received analysis, **Export** exports that received version, not your own analysis of the project.

## Good to know

- If the project still has its full saved translation, you get the whole text even when the analysis covered only some pages. For older projects without the full saved text, only the analysed paragraphs are exported, and a notice tells you so.
- Long AI notes are split into numbered parts, `[1/2]`, `[2/2]`, because Google Docs limits how long a comment can be.
- If a note cannot be matched to its place in the text, it is attached near the end of the document instead of being lost.
- If Google sign-in has expired, sign in again and retry. If the document was created but its comments could not be added, the message includes the document link so you can open it.
