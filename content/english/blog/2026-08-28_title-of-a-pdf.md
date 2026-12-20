---
title: "The title of an accessible PDF"
date: 2026-08-28
slug: "title-of-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "metadata"
description: "The document title is the name a screen reader reads out as soon as you open the PDF. It is also shown in the title bar."
---

The document title is the name a screen reader reads out as soon as you open the PDF. It is also shown in the title bar.

**WCAG success criterion:** 2.4.2 Page Titled (A)

## How it should be

A PDF has a document title in its metadata, separate from the file name. A screen reader reads that title out as soon as you open the document, and it is shown in the title bar of the reader.

If there is no title, you hear the file name, and that is often something like P416600\_-Grotenhuysweg-asfalteringswerkzaamheden.pdf. The first heading on the cover is not the document title: that is text on a page.

The two are often confused, and the difference decides which tag the text on the title page gets. PDF 1.7 has no title tag, so you turn the title on the page into an ordinary paragraph. PDF 2.0 does have a title tag, and you use it. This is how the [Tagged PDF Best Practice Guide](https://pdfa.org/resource/tagged-pdf-best-practice-guide-syntax/) of the PDF Association describes it.

If the title on the title page is tagged as a level 1 heading anyway, it depends on the version. In PDF 1.7 that is not an error as long as the headings below it are right, although it is not the best choice. It is an error in PDF 2.0, and also when another level 1 heading follows directly after the title. More level 1 headings further on, for example one per chapter, are fine. You do not need to change an existing PDF 1.7 for this.

## What often goes wrong

- There is no title. With 21 times in 43 documents, this is the most common PDF finding in our own audits.
- There is a title, but the setting to display it is off. The reader then still shows the file name.
- The title says nothing: "Document1", "Microsoft Word - letter.docx", or a string of characters that is not text.
- The title does not describe the content. A program cannot see this, because such a title looks the same as a good one.
- The title on the title page is a level 1 heading, and so is the heading directly after it. The list of headings then starts with a double entry, and the title looks like the first chapter.

## Where you fix it

The title is a property of the file, not the heading on the cover. In Word you set it under File, Info; in InDesign under File, File Info.

We built a tool that repairs PDFs. [Check your PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren): it is free, needs no account, and shows per topic what is missing in your PDF.
