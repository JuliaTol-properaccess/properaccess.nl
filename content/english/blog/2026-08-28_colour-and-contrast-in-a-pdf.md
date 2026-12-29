---
title: "Colour and contrast in an accessible PDF"
date: 2026-08-28
slug: "colour-and-contrast-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "contrast"
description: "Text needs enough contrast with the background, and information should never be in colour alone."
---

Text needs enough contrast with the background, and information should never be in colour alone.

**WCAG success criterion:** 1.4.1 Use of Color (A), 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast (both AA)

## How it should be

Text has enough contrast with the background, and information is never in colour alone. In a chart with a legend that only works with colour, the whole chart is lost for someone who cannot tell the colours apart.

In a PDF, the colour of text is a state of the drawing instruction, and the background is a shape that was drawn earlier. To measure contrast you therefore have to draw the page. Our check does that, on all pages, and measures for each place the contrast of the text against what is below it. The requirement is 4.5 to 1, and 3 to 1 for text of 18 point or larger, or 14 point bold. The check cannot see bold, so text of 14 to 18 point that reaches 3 to 1 is listed under to check. It does not measure text in an image. In the PDF with the original layout, our tool gives text with too little contrast a different colour. That does not always work, for example with text on a photo. The Export window of the editor shows which text got a different colour. On a scanned page the letters are pixels. There you draw a frame in the editor and choose a colour for the letters, see [Changing text colour on a scan](/en/blog/changing-text-colour-on-a-scan/). Whether a chart only works with colour, and whether lines and areas have enough contrast, you check yourself.

## What often goes wrong

- The contrast of text is too low. 9 times in 43 documents for small text, 3 times for large text.
- The legend of a chart or a map only works with colour.
- Lines, bars or buttons have too little contrast with what is around them.

## Where you fix it

You fix this in the design and not in the PDF: give text enough contrast with the background, and add a label, a shape or a pattern next to colour.

We built a tool that repairs PDFs. [Check your PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren): it is free, needs no account, and shows per topic what is missing in your PDF.
