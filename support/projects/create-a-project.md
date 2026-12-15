---
layout: support-article
title: Create a project
description: 'Step-by-step: add a book from an ePub or PDF source and a translation from Google Docs or a document file.'
category: Projects & Dashboard
category_slug: projects
permalink: /support/projects/create-a-project/
nav_order: 1
tags: [project, new project, setup, ePub, PDF, words, pages]
applies_to: [pagenorma S, pagenorma QS]
last_modified_at: '2026-12-15'
related: [/support/projects/supported-file-formats/, /support/projects/standard-pages-explained/, /support/projects/understand-your-project-card/]
---

A project holds one book: its source text, your translation, your rate and your deadline.

## Steps

1. On the **Dashboard**, click **New Project**.
2. Under **Select source ePub or PDF**, choose the original book. See [Supported file formats]({% link support/projects/supported-file-formats.md %}).
3. Choose where your translation lives:
   - the **Translation Google Doc** tab, then **Choose Google Doc…** — see [Connect Google Docs]({% link support/connections/connect-google-docs.md %}), or
   - the **Document file (docx/rtf/odt/txt)** tab — see [Use a document file]({% link support/connections/use-a-document-file.md %}).
4. Optionally set **Translation language (for AI commentary)**. Leave it on **Auto-detect (recommended)** unless the language is detected wrongly.
5. Click **⚡ Fetch Data from ePub/PDF & Translation**. pagenorma reads both texts, then shows word and character counts with approximate page equivalents. It also fills in the title and cover when it can, and suggests the source target.
6. Fill in the project details (fields marked * are required):

| Field | Notes |
|---|---|
| **Book Title / Project Name** * | Filled from the source file when empty. |
| **Client / Publisher** | Shown on the card and in Financial Analytics. If empty, the card says *Independent project*. |
| **Billing unit (this project)** | **Standard pages** or **Words**. The labels and calculations below follow this choice. |
| **Page standard (this project)** | *1800 characters with spaces* or *1500 characters without spaces*. Used when billing by pages and for page equivalents. |
| **Source target** * | Target in the selected unit (standard pages or words). Filled in for you; you can correct it. |
| **Rate** * | Your fee per page or per word, shown in your selected currency. |
| **Start Date** * and **Target Deadline** * | Used for pace and monthly earnings. |
| **Daily Target** | Your planned pace (pages/day or words/day). Optional. |
| **Work on Weekends?** | **No** counts business days only; **Yes** counts all calendar days. |

7. Click **Save Project**.

Your project appears on the Dashboard. It is stored in your browser, not on a server.

## Good to know

- If the source file cannot be processed, pagenorma saves the project without source text and tells you. You will need to select the file again before you can run an analysis.
- Amounts are shown in the currency selected in [Settings]({% link support/earnings/set-up-deductions.md %}). Changing the currency does not convert amounts automatically.
- The billing unit and page standard are per project. New-project defaults can be set in Settings.
