---
layout: support-article
title: Standard pages and billing units
description: How pagenorma counts words and standard pages, which page standards you can choose, and how this affects progress, earnings and AI usage.
category: Projects & Dashboard
category_slug: projects
permalink: /support/projects/standard-pages-explained/
nav_order: 4
tags: [standard page, characters, '1800', '1500', pages, words, billing unit]
applies_to: [pagenorma S, pagenorma QS]
last_modified_at: '2026-12-15'
related: [/support/projects/understand-your-project-card/, /support/usage/monthly-allowance/, /support/projects/create-a-project/]
---

Literary translation is usually paid by the standard page, but some contracts are priced by the word. pagenorma supports both.

## Billing units

When you create or edit a project, choose a **billing unit**:

- **Standard pages** — progress, target, pace and rate are based on pages.
- **Words** — progress, target, pace and rate are based on words.

The billing unit is set per project. You can also set a default for new projects in **Settings → Standard Page & Billing**.

## Page standards

For page-based work, pagenorma supports two common definitions:

| Page standard | Meaning |
|---|---|
| **1800 characters with spaces** | 1 standard page = 1,800 characters, including spaces. This is the default. |
| **1500 characters without spaces** | 1 standard page = 1,500 characters, not counting spaces. |

The page standard is set per project. pagenorma also shows word and page equivalents side by side so you can compare volumes.

## Where it is used

- **Progress and pace** — measured in the project's billing unit (pages or words). Page counts use the project's page standard.
- **Earnings** — translated work multiplied by your rate per page or per word, in your selected currency. See [Financial Analytics]({% link support/earnings/financial-analytics.md %}).
- **Source target** in the project form — suggested from the source text when you fetch the data.
- **AI usage** — analysis and glossary pages are counted in standard pages of **1,800 characters with spaces** (the analysis/quota standard), regardless of the project's page standard or billing unit. A run is charged for the larger of the source and the translation, rounded up.
- **Page ranges** — when you [choose pages to analyse]({% link support/analysis/choose-pages-to-analyse.md %}), "page 78" means the 78th block of 1,800 characters.

## Good to know

- Existing projects keep their previous settings unless you change them.
- Word counts are calculated from the text itself. Page counts depend on the selected page standard.
