---
title: "The language of an accessible PDF"
date: 2026-08-28
slug: "language-of-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "metadata"
description: "The language of the document decides which pronunciation a screen reader uses to read the text."
---

The language of the document decides which pronunciation a screen reader uses to read the text.

**WCAG success criterion:** 3.1.1 Language of Page (A), 3.1.2 Language of Parts (AA)

## How it should be

A screen reader chooses its pronunciation based on the language set in the document. If no language is set, it falls back to the system language of the reader, and then a Dutch document is read out with an English voice.

A wrong language is worse than a missing one, because then it goes wrong and the fallback no longer helps.

## What often goes wrong

- No language is set. 9 times in 43 documents in our audits.
- The language set does not match the text, for example en-US on a Dutch document.
- The value is not a valid language code, such as nl_NL with an underscore. A screen reader does nothing with it, so the result is the same as an empty field.
- The document language is right, but most of the text is marked as another language, while that text is in the document language. One cause is Word: the proofing language is carried over into the PDF.

## Where you fix it

Set the language in the source file, and set it separately for a piece of text in another language. In Word you do this under Review, Language; in InDesign the language is in the Character panel.

## How to do it in our tool

[Checking a PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren) is free and needs no account.

Word and PowerPoint sometimes set a different language on a heading or a paragraph. That is why, when converting to HTML, all text gets the language of the document. If a paragraph had a different language in your PDF, the editor reports it. If the text really is in that language, you set it back with one button. In the editor you can also choose the language of a paragraph yourself, or of several paragraphs at once.
