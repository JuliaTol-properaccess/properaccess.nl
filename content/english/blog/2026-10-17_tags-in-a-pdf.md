---
title: "Tags in an accessible PDF"
date: 2026-10-17
slug: "tags-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "tags"
description: "Tags are containers for the information a screen reader reads out. They say what a heading, a list or a table is."
---

Tags are containers for the information a screen reader reads out. They say what a heading, a list or a table is.

**WCAG success criterion:** 1.3.1 Info and Relationships (A)

## How it should be

The tag structure is the layer that says what a heading is, what a list is and in which order the text is read. Assistive technology reads that layer, not the page.

Without a tag structure, someone with a screen reader hears loose pieces of text in the order in which they are stored in the file, and that is usually not the order in which you read them on the page. All other topics depend on this one: if there is no tag structure, the rest of the check cannot be done.

## What often goes wrong

- The document has no tag structure at all. In our audits this occurred 10 times in 43 documents.
- Part of the document has no tags. That part does not exist for assistive technology, and you cannot see this on the page.
- A page is tagged, but a piece of text on it is outside the tag structure and is not marked as an artifact either (content that a screen reader skips on purpose). That text is not available to assistive technology. If it is a page number or a running header, it should be marked as an artifact.
- Information is only in the header or the footer, for example a version number or a date. Those lines are rightly artifacts, but as a result someone with a screen reader does not hear that information anywhere. Put it in the text as well, for example on the title page. A program cannot detect this; a person has to check it.
- There is a tag structure, but the document is not marked as tagged. PDF readers that go by that setting ignore the structure that is there.
- The document is a scan: it contains no text, only images of text. Adding tags does not solve that, because there is nothing to put a tag around. Text recognition (OCR) turns it into text, but that text can contain errors and is not tagged yet. So first ask for the original file, or put the content on a web page. If neither is possible, text recognition is the first step and not the last.
- Part of the document is a scan. A report is typed, but the cover or the page with signatures is scanned. In our test set of 694 PDFs we found 43 documents with typed pages and pages that are only an image, 186 of those pages in total. In 13 documents it was only the first or the last page. Not every such page is a scan: in a sample of 46, 15 were a photo without text.
- A scan contains a logo or a QR code. The whole page is one image, so there is no separate object to give a text alternative.

## Where you fix it

The tags come from the source file. Export from Word for Windows with Save As PDF and not with Print to PDF, and under Options tick the box for document structure tags for accessibility. Even then, Word usually does not produce a PDF that is entirely right, so always check the result. In InDesign you turn on the option for a tagged PDF. A file that was exported without tags means manual work in Acrobat afterwards.

## How to do it in our tool

[Checking a PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren) is free and needs no account.

1. Convert the PDF to HTML. If the whole document is a scan, every page gets text recognition. In a document with typed and scanned pages, the tool decides per page. A page with little text, such as a photo, a signature or a cover with only a title, then stays an image.
2. Check that every scanned page got text, and read the recognised text against the page.
3. If there is a logo or a QR code in the scan, choose **Take image from the PDF** and **Mark a frame on the page**. Enter the frame in millimetres, or drag with the mouse across the page. The frame becomes an image with its own text alternative. For a QR code, put where the code leads in the text alternative, for example the URL.
4. Recognised text that falls entirely inside the frame is taken out of the text by the tool. Put that text in the text alternative. Text that only touches the frame stays. The editor then tells you to check that text yourself.
