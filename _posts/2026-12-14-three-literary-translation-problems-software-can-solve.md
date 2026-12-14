---
layout: post
title: "Three literary translation problems software can actually solve"
date: 2026-12-14
categories: [tips-tricks]
description: "Literary translators often point to the same pain points: tools that break the flow of prose, consistency that lives in spreadsheets, and project admin done by hand. Here's how pagenorma approaches each one."
hero_image: /assets/images/blog/literary-translation-problems.png
thumbnail: /assets/images/blog/literary-translation-problems.svg
hero_image_alt: "Three cards showing flow, consistency, and planning problems in literary translation"
---

Ask literary translators what software gets wrong and you hear a familiar list. In Reddit discussions like ["Tools for Literary Translation"](https://www.reddit.com/r/TranslationStudies/comments/pghaob/tools_for_literary_translation/), ["Literary translators (with or without the use of CAT tools)"](https://www.reddit.com/r/TranslationStudies/comments/utwx9v/literary_translators_with_or_without_the_use_of/), ["Help on software for book translation"](https://www.reddit.com/r/TranslationStudies/comments/1h199w0/help_on_software_for_book_translation/) or [How do you manage your freelance projects and clients? Spreadsheet, app, or something else?](https://www.reddit.com/r/TranslationStudies/comments/1s70mwa/how_do_you_manage_your_freelance_projects_and/) the same themes keep coming up: sentence-by-sentence tools interrupt the prose, keeping track of terms across a whole book is manual work, and the business side of a long project lives in separate spreadsheets.

None of these are literary problems. They are workflow problems. pagenorma was built around them.

## 1. Segmentation breaks the flow of prose

The most common complaint is structural. CAT tools segment text into sentences or even clauses, which is useful for repetitive technical material but awkward for literature. Translators describe losing the wider view of a paragraph, struggling to reorder sentences, and having to note repetitions by hand because the tool's unit is too small for the way a book actually reads.

pagenorma takes a different approach. It does not ask you to translate inside a segmented CAT editor. You keep writing in the document you already use—Word or Google Docs—and pagenorma [connects to that working document]({{ '/features/integrations/' | relative_url }}) to read your progress. When you need to review, the [side-by-side analysis view]({{ '/features/analysis/' | relative_url }}) shows source and translation aligned paragraph by paragraph, with inline QA commentary. The point is to keep the manuscript whole while still giving you the checks a tool can provide.

## 2. Consistency lives in spreadsheets and memory

The second pain point is consistency over distance. A novel or non-fiction book can run to 100,000 words. Characters' names, recurring motifs, invented terms, and deliberate repetitions have to stay consistent—but also sometimes intentionally inconsistent. Several translators describe keeping parallel Excel lists and switching between files just to confirm how they translated a term fifty pages earlier.

pagenorma keeps that context attached to the project. The [QA & glossary analysis]({{ '/features/analysis/' | relative_url }}) builds a glossary from your text, lets you look up term occurrences with context, and runs QA checks between the source and your translation. For decisions that need a human note—why you chose a name, what an author confirmed, which repetition is deliberate—you can use [Translator's notes]({{ '/features/translation-notes/' | relative_url }}) to leave a note on the exact paragraph. Notes sit beside the source and translation, so the reason for a choice stays next to the passage it belongs to.

## 3. Deadlines and income are calculated by hand

The third problem is not about the text at all. It is about the project around the text. How many standard pages are left? What pace do you need to finish on time? What will the month actually net after taxes and contributions? For many freelancers the answer is a spreadsheet with manual formulas, updated whenever the word count changes.

pagenorma makes that the baseline. It [parses the source file]({{ '/features/integrations/' | relative_url }}) to determine the volume of the work, then [tracks your required versus planned daily pace]({{ '/features/pacing/' | relative_url }}) against your deadline and weekend preferences. On the money side, [earnings tracking]({{ '/features/metrics/' | relative_url }}) calculates gross and net income per project and per month, using the deductions you define. The goal is simple: fewer side calculations, fewer surprises near the deadline.

## A tool that stays out of the way

A pattern runs through all three problems. Literary translators do not want software that replaces their judgement or forces the text into a rigid grid. They want software that handles the mechanical parts—counting, checking, remembering, forecasting—without taking over the writing.

That is the niche pagenorma tries to fill: a manuscript-first workspace for people who translate books. Your projects stay in your browser, you write in your own document, and the app steps in where a spreadsheet or a segmented editor would normally slow you down.

If any of these problems sound familiar, you can [open pagenorma]({{ '/app/' | relative_url }}) and try it on a real chapter. The most honest test is your own manuscript.
