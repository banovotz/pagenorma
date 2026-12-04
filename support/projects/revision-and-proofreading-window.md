---
layout: support-article
title: Reserve time for revision and proofreading
description: Set aside the last working days before the deadline for revision and proofreading, and follow revision progress on the project card.
category: Projects & Dashboard
category_slug: projects
permalink: /support/projects/revision-and-proofreading-window/
nav_order: 8
tags: [revision, proofreading, timeline, deadline, progress]
applies_to: [pagenorma S, pagenorma QS]
last_modified_at: '2026-12-04'
related: [/support/projects/create-a-project/, /support/projects/understand-your-project-card/, /support/projects/mark-a-project-completed/]
---

Instead of translating right up to the deadline, you can reserve the last working days for revision and proofreading. pagenorma then moves your translation deadline earlier and keeps the revision time visible on the project card.

## Set the window

1. Open the project form (**New Project**, or **Edit** on an existing project).
2. Fill in **Start Date** and **Target Deadline**.
3. Under **Revision & proofreading at the end (working days)**, type the number of days or click a preset: **0**, **3**, **5**, **7** or **10**.
4. Optionally set **Revision pace (pages/day)**. Leave it empty to let pagenorma work out the pace from the page count and the days.
5. Check the preview under the field, then click **Save Project**.

The field is part of translator projects. Editor projects do not show it.

## How the window works

The days you enter are the **last working days before the Target Deadline**. You do not enter a separate translation deadline: pagenorma derives it.

For example, if a project has 20 working days and you reserve 3, the first 17 are translation days and the last 3 are revision days.

Working days follow **Work on Weekends?**:

- **No (Business days only)** counts Monday to Friday.
- **Yes (All calendar days)** counts every day.

## Read the preview

The preview under the field updates as you change the dates, days or page count. It shows lines such as:

- **Translation:** 2 Dec → 17 Dec · 17 working days
- **Revision & proofreading:** 18 Dec → 20 Dec · 3 working days
- **Plan:** 7.5 pages/day (auto) · covers all 100 pages

If you set a revision pace that cannot cover the whole book, the preview warns that some pages have no revision time and offers ways to fix the plan:

- **Use suggested … pages/day** — clears your manual pace and uses the automatic pace.
- **Extend revision to … days** — reserves more days, which shortens translation time.
- **Move deadline to … (+… working days)** — keeps the translation time and moves the delivery date.

Revision days must be shorter than the whole project timeline. If they cover every working day, pagenorma shows an error and will not save until you reduce them or move the deadline.

## Follow revision on the card

A project with a revision window has a split progress bar: translation on the left, revision on the right. Its legend reads, for example, *Project 62% · 17 translation days · 3 revision days*. The project percentage combines both phases, weighted by their planned length.

The revision block shows the window, for example **Revision & proofreading · 3 days (18 Dec–20 Dec)**, and lets you record progress:

- Drag the **Revision progress** slider from 0 to 100%. The readout shows the percentage and the approximate number of pages, such as *40% · ≈ 40 of 100 pages*.
- The plan line shows the planned pace and, when needed, the pace required to finish in time, such as *Plan 7.5/day · Need 12/day*.
- The status reads **Not started**, **On track**, **…% ahead of plan**, **…% behind plan** or **Complete**. A marker on the revision segment shows where the plan expects you to be today.
- If the plan cannot cover all pages, a **Replan revision** button appears on the card.

Revision progress is your own record and is saved as you move the slider. It is not calculated from the analysis or from the amount of text you have translated. Changing the dates or number of revision days later keeps the percentage you already recorded.

## Phases and completion

- During the translation phase, the card counts the days left until the derived translation deadline and mentions that the revision days are excluded.
- When the translation deadline passes, the card either warns that the revision phase has started with untranslated pages left, or confirms that revision and proofreading are in progress.
- During revision, the card counts the days left until delivery.
- At 100%, the revision block says **Revision & proofreading complete!**

The card offers to [mark the project as completed]({% link support/projects/mark-a-project-completed.md %}) only when the translation is at least 95% by character count **and** revision progress is 100%.
