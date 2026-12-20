---
title: "Headings in an accessible PDF"
date: 2026-08-28
slug: "headings-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "headings"
description: "Headings are needed for the structure, the bookmarks and the hierarchy of the content."
---

Headings are needed for the structure, the bookmarks and the hierarchy of the content.

**WCAG success criterion:** 1.3.1 Info and Relationships (A)

## How it should be

Headings are how someone with a screen reader navigates a document. In a PDF these are the tags /H1 to /H6.

Text that is only set larger and bolder looks like a heading but is not one. Someone who cannot see the document will not find such a heading in the list of headings, and has to go through the whole document in order.

## What often goes wrong

- Headings are not marked as headings. With 11 times in 43 documents, this is the second most common PDF finding we have.
- There is a heading tag with no content below it. A screen reader announces a heading and then nothing follows.
- There is a heading tag with no text in it, or only a space. The list of headings in a screen reader then shows an empty line.
- Two consecutive headings skip a level, for example an /H2 with an /H4 directly below it. Someone navigating by headings thinks a part is missing. For PDF/UA-1 this is an error. For WCAG it is not an error in every case.
- The document title is a level 1 heading. A screen reader then lists it as the heading of a section. If another level 1 heading follows directly after the title, the two are on the same level, and the structure is no longer right. That is always an error. More level 1 headings further on, for example one per chapter, are fine. If no level 1 heading follows directly after the title, it is a recommendation in PDF 1.7 and older, and an error in PDF 2.0, because there the title has its own tag.
- There are heading tags, but they are misused in another way, for example 40 headings on 5 pages, or a skipped level with a paragraph between the two headings. That still needs a person: the ratio is suspicious, but you cannot build a hard rule on it.

## Where you fix it

Use the heading styles of the program: Heading 1 and Heading 2 in Word, a paragraph style with an export tag in InDesign. Text that you only make larger and bold ends up in the PDF as an ordinary paragraph.

We built a tool that repairs PDFs. [Check your PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren): it is free, needs no account, and shows per topic what is missing in your PDF.
