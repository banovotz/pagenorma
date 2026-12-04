---
layout: post
title: "Translator's notes: a margin for every paragraph"
date: 2026-12-04
categories: [product-updates]
description: "pagenorma now puts source, translation, and your own notes side by side—paragraph by paragraph, with AI commentary and link previews one click away."
hero_image: /assets/images/blog/translator-notes.svg
thumbnail: /assets/images/blog/translator-notes.svg
hero_image_alt: "Source, translation, and translator's notes in three aligned columns in pagenorma"
---

Every translation has a second manuscript: the margin. The word you chose instead of the obvious one. The pun that refused to cross the language border. The question for the author, the review of a source edition, the note to self about the ending. For years those notes have lived in a separate document, on a sticky note, or in your head. pagenorma now gives them a place beside the text.

## What's new

Open any project and click **My Notes**. The view puts three columns side by side: **Source**, **Translation**, and **Notes**. Every row is a paragraph, so the note and the passage it belongs to stay together.

- Write, edit, and delete a note for any paragraph.
- Paste a link and get a preview card with the page title, description, and image.
- Preview the AI comment for that paragraph and choose **Copy into my note** if you want to keep it and rework it in your own words.
- Search source, translation, notes, and AI commentary in one field.
- Hide untranslated front matter so paragraph #1 is the first line you actually translated.

## Notes that follow the text, not the line number

A paragraph number is a fragile thing. Run the analysis again and the count can shift. Notes are therefore saved with the paragraph's source and translation text, not just its position. When the view loads, pagenorma looks for the paragraph by that text before placing the note. The margin should not slide down the page after a re-analysis, and now it doesn't.

## Your note and the AI note, side by side

If the project has an AI analysis, the Notes column shows the AI commentary for the same paragraph. You can read it in place, then copy it into your own note and edit it. Sometimes the machine points at the right problem but suggests the wrong solution. Keeping both versions next to the source makes that easier to judge.

Search works across all four layers at once—source, translation, your note, and the AI comment. This is especially useful when you remember a note by the problem it described rather than the paragraph it sat on.

## Private by default

Notes are stored in the same local database as your projects and are marked **Visible to you only**. They are included in the JSON backup export. Sharing a project does not share your notes, and exporting the analysis to Word or Google Docs does not include them either.

One exception to the local-only rule: when you paste a link, only that URL goes to the link-preview service so it can fetch the page's title and image. The note itself stays in your browser.

## Worth knowing

- Link previews need you to be signed in with a verified email address. If a site blocks previews, the link is still saved.
- Notes belong to a project on the device where you wrote them. Back up or move them with the JSON backup export.
- No analysis? Notes still work against the raw source and translation paragraphs, though alignment may be approximate. Run **Analyze Text** first if you want the AI commentary beside them.

## Try it

Open [pagenorma]({{ '/app/' | relative_url }}), pick a project, and click **My Notes**. Start with the paragraph that has been bothering you. That is usually the one that deserves a note.
