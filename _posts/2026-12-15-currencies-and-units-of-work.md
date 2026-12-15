---
layout: post
title: "Release notes: currencies and flexible units of work"
date: 2026-12-15
categories: [product-updates]
description: "Track projects in your own currency, and bill by words or standard pages—with the page standard your contract uses."
hero_image: /assets/images/blog/currencies-and-units.svg
thumbnail: /assets/images/blog/currencies-and-units.png
image: /assets/images/blog/currencies-and-units.png
hero_image_alt: "pagenorma settings showing currency selection and a project set up to bill by standard pages or words"
---

Two small but practical updates are live in pagenorma: you can now choose the currency used across the app, and you can set up each project to track work in the unit your contract actually uses.

## Choose your currency

Until now, amounts in pagenorma were shown in euros. You can now pick a different currency in **Settings → Currency**.

- Enter a 3-letter currency code (EUR, USD, GBP, CHF, JPY, and many others).
- The selected currency is used for rates, project totals, and earnings.
- Changing the currency only changes how amounts are displayed. pagenorma does not convert numbers automatically, so if you switch currencies you should update your rates and amounts yourself.

This keeps the money view aligned with the currency you invoice in, without guessing exchange rates.

## Bill by words or standard pages

Different clients define a "page" differently, and some contracts are priced by the word. New projects can now be set up with the billing unit that matches the job.

When creating or editing a project, you can choose:

- **Billing unit:** Standard pages or Words.
- **Page standard (for page-based projects):** 1,800 characters with spaces, or 1,500 characters without spaces.

pagenorma adapts the project setup around that choice. The source target, rate, daily target, and revision pace labels follow the selected unit, and progress and earnings are calculated using the same unit.

## Words and pages, shown together

Even when you bill by words, page counts still matter. pagenorma shows both measures side by side—for example, source and translation word counts with their approximate page equivalents—and notes which page standard was used.

This makes it easier to compare a word-based contract with a page-based brief, or to sanity-check a volume when a client counts differently than you do.

## Good to know

- Currency is a global display setting. Billing unit and page standard are set per project, so an old page-based project and a new word-based project can live in the same dashboard.
- Existing projects keep their previous behavior unless you change them.
- Word counts are calculated from the text itself; page counts depend on the page standard you select.

## Try it

Open [Settings]({{ '/app/' | relative_url }}) to pick your currency, then create or edit a project to choose its billing unit. If you track work across different markets or contract types, this should make the numbers in pagenorma match the numbers on your invoice.
