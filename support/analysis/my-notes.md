---
layout: support-article
title: Keep translator's notes with My Notes
description: Use My Notes to keep private notes, link previews and AI comments beside each source and translation paragraph.
category: AI Translation Analysis
category_slug: analysis
permalink: /support/analysis/my-notes/
nav_order: 7
tags: [notes, My Notes, translator notes, paragraphs, links, AI commentary]
applies_to: [pagenorma S, pagenorma QS]
last_modified_at: '2026-12-04'
related: [/support/analysis/read-the-side-by-side-view/, /support/analysis/how-ai-commentary-works/, /support/data/back-up-and-restore/]
---

**My Notes** is a private margin beside your translation. Each note belongs to a paragraph, so you can record a word choice, a question for the author or a useful link without leaving the text.

## Open My Notes

1. Open the **Dashboard**.
2. Find the project and click **My Notes** on its card.
3. The analysis workspace opens on the **My Notes** tab. Use the **AI Commentary** tab to switch back to the other view.

The view has three columns, aligned paragraph by paragraph:

| Column | Content |
|---|---|
| **Source** | The original paragraph. |
| **Translation** | Your translation of it. |
| **Notes** | Your note and its link previews, plus a way to preview the AI comment for that paragraph. |

Each row has a number such as `#12`. The view shows 20 paragraphs per page; use **Previous**, **Next** and the page numbers to move through the text.

## Write a note

1. In the **Notes** column, click **Add note** below the paragraph you want to annotate.
2. Type your note. You can use several lines.
3. Click **Save note**, or press **Ctrl+Enter** on Windows or **Cmd+Enter** on Mac.

To change a note, click **Edit note**, make your changes and save again. To remove it, click **Delete** and confirm. Clearing the text and saving also removes the note.

Each note is saved on its own, so there is no separate save step for the whole page.

## Add a link

Paste a URL anywhere in your note, then save. pagenorma creates a preview card with the page title, description and image, so a dictionary entry or a source edition is recognisable at a glance.

- Leave the URL in the note to keep its preview. Remove the URL and the preview is removed too.
- If a page cannot be previewed, the link is still saved. You can click **Refresh** on the preview while editing the note to try again.
- Previews need you to be signed in with a verified email address. Only the URL is sent to the preview service; the note itself stays in your browser.

## Use the AI comment

If the project has an AI analysis, a **Preview AI note** button appears for paragraphs with a comment.

1. Click **Preview AI note** to read the comment beside the paragraph.
2. Click **Copy into my note** to add it to your own note.
3. Edit the text as you wish, then save.

The AI comment is a starting point, not a verdict. You can keep your own wording without copying it at all.

If the project has no analysis, the view says so and offers **Analyze Text**. Notes still work against the raw source and translation paragraphs, but their alignment may be approximate. See [Run an AI analysis]({% link support/analysis/run-an-analysis.md %}).

## Search and front matter

Type in **Search source, translation, notes or AI commentary** to filter the paragraphs. Suggestions appear as you type, and **Enter** runs the search. The counter shows how many paragraphs match and which page you are on.

**Hide untranslated front matter** is ticked by default. It hides paragraphs that have no translation yet, such as a copyright page, so the first row is the first line you actually translated. Untick it to see those paragraphs. The setting is shared with the **AI Commentary** view.

## Where notes are kept

- Notes are stored in your browser, in the same local database as your projects, and are marked **Visible to you only**.
- Each note is saved with the paragraph's source and translation text. If you run the analysis again and paragraph numbers shift, pagenorma uses the saved text to find the paragraph again, so the note does not move to a different passage.
- Notes are not tied to a saved analysis. Re-running or replacing the analysis does not remove them, but deleting the project deletes its notes.
- Notes are included in the [JSON backup]({% link support/data/back-up-and-restore.md %}). Use that to move them to another device or browser.
- Your notes are not included when you share a project or export an analysis to Word or Google Docs.
- Clearing your browser's site data removes your notes, as it removes your projects.

## Good to know

- **My Notes** works on shared projects too. The notes stay with your copy on your device and are not sent to the person who shared the project.
- Notes do not sync between devices. Export a backup on one device and import it on another.
- The AI comment comes from the project's current analysis. If you run a new analysis, the comments shown in My Notes can change.
- Link previews need an internet connection and a signed-in, verified account; notes themselves work offline.
