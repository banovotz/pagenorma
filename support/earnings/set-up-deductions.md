---
layout: support-article
title: Set up your deductions
description: Choose between a fixed monthly contribution and a percentage deduction to get net earnings that match your situation.
category: Earnings & Analytics
category_slug: earnings
permalink: /support/earnings/set-up-deductions/
nav_order: 2
tags: [settings, deductions, net, contributions, tax, currency]
applies_to: [pagenorma S, pagenorma QS]
last_modified_at: '2026-12-15'
related: [/support/earnings/financial-analytics/, /support/data/back-up-and-restore/]
---

Financial Analytics turns your gross earnings into net earnings using the model you choose in **Settings → Financials & Deductions**.

## Choose a currency

In **Settings → Currency**, enter a 3-letter currency code (for example EUR, USD, GBP). This currency is used for rates and earnings across the app. Changing it only changes how amounts are displayed—pagenorma does not convert numbers, so update your rates and amounts yourself if you switch currencies.

## Choose a deduction model

**Sole proprietorship / Business (fixed monthly contribution deductions)**

Enter **Fixed monthly contributions**. This amount is subtracted once for every month in which at least one project is due. Months with no project due show 0.00.

*Example:* contributions are 200. In June two projects are due, with 1,500 and 500 gross. The June net is 1,800.

**Percentage deduction per contract (author contract / freelance)**

Enter **Contribution rate (%)**. Each project's gross amount is reduced by that percentage in the month it is due.

*Example:* the rate is 15% and a project's gross is 1,000. The net is 850.

## Save

Click **Save Settings**. You will see *Settings saved successfully!*

## Standard page & billing defaults

**Settings → Standard Page & Billing** sets the defaults for new projects:

- **Default billing unit** — Standard pages or Words.
- **Standard page definition** — *1800 characters with spaces* (standard) or *1500 characters without spaces*.

Existing projects keep their own settings. You can also change the billing unit and page standard per project when you create or edit it. AI analysis and quota always use the 1800-characters-with-spaces page.

## Good to know

- These settings change the **Analytics** screen only. The gross totals on the Dashboard are not affected.
- They are stored in this browser. They are not part of a [database backup]({% link support/data/back-up-and-restore.md %}), so note them down if you move to another device.
- Under the fixed model, a month's net can be negative, and is then shown in red.
