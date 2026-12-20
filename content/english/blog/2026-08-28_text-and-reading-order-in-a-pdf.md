---
title: "Text and reading order in an accessible PDF"
date: 2026-08-28
slug: "text-and-reading-order-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "reading order"
description: "The reading order decides in which order a screen reader reads the text. It can differ from how it looks on the page."
---

The reading order decides in which order a screen reader reads the text. It can differ from how it looks on the page.

**WCAG success criterion:** 1.3.1 Info and Relationships, 1.3.2 Meaningful Sequence, 1.3.3 Sensory Characteristics, 3.3.7 Redundant Entry (all A)

## How it should be

The tag structure also records the order in which the text is read, and that order is separate from how it looks on the page. With two columns side by side, the tag order can run line by line from left to right, while visually you first read the whole left column.

A paragraph should also be one paragraph, and an instruction should work for someone who cannot see the page.

## What often goes wrong

- The order in the tags is not the order in which you read the document.
- Images are at the end of the reading order, while they belong in the middle of page 2. A screen reader then only mentions them after the whole text has been read.
- An instruction refers to position, shape or colour: "the button at the bottom right", "the red box".
- Every line of a paragraph has its own tag, or there are empty paragraphs in between as white space. In our measurement: 290 of the 2,158 paragraphs, in 12 of the 16 tagged documents.
- Copying is disabled in a document with fillable fields. Someone who has to copy data from the document into the fields can only retype it.
- The text layer contains something other than the page. A ligature (two letters as one character, such as "fi") can be read as a character from the Unicode private use area. The file then contains a different character than the page shows. A missing space between words can also occur here. In our test set: 32 characters from the private use area in 2 of the 33 documents, 3 times the ligature "fi" and 29 times a bullet.
- One link is two or more links in the structure. You then hear two announcements, each with part of the text, and the list of links in the document shows two half link texts. In our test set: 23 cases in 275 links.

## Where you fix it

The reading order follows the order of the source file. Put floating text boxes and images where they should be read, and do not refer to a position, a shape or a colour in the text.

## How to check it

Do not use Reflow in Acrobat or the Read Out Loud function to check the reading order. According to [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/leesvolgorde-pdf/), reflow does not follow the PDF specification, and Read Out Loud gives no indication of whether the order in the tags is right. So a good result says nothing about the reading order. That site recommends the screen reader preview of PAC, a checker for PDF accessibility. We recommend also reading the document with a screen reader.

We built a tool that repairs PDFs. [Check your PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren): it is free, needs no account, and shows per topic what is missing in your PDF.
