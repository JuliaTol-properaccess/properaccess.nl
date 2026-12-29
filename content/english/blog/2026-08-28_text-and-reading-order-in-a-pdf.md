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
- There is a space between every letter: "S t e p s" instead of "Steps". Assistive technology gets separate letters, and a screen reader may read them out one by one. In a client PDF from PowerPoint we found this in 24 pieces of text.
- The characters have no Unicode value. The screen shows normal letters, but the file does not say which letter belongs to a character. Assistive technology then has to guess. In a client PDF of 6 pages this applied to 10,663 of the 11,166 characters.
- One link is two or more links in the structure. You then hear two announcements, each with part of the text, and the list of links in the document shows two half link texts. In our test set: 23 cases in 275 links.

## Where you fix it

The reading order follows the order of the source file. Put floating text boxes and images where they should be read, and do not refer to a position, a shape or a colour in the text.

If you get a PDF with characters without a Unicode value, ask for the source file and create the PDF again.

## How to check it

Do not use Reflow in Acrobat or the Read Out Loud function to check the reading order. According to [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/leesvolgorde-pdf/), reflow does not follow the PDF specification, and Read Out Loud gives no indication of whether the order in the tags is right. So a good result says nothing about the reading order. That site recommends the screen reader preview of PAC, a checker for PDF accessibility. We recommend also reading the document with a screen reader.

Also copy a piece of text from the PDF and paste it into a text editor. If there are spaces between the letters, assistive technology gets the text that way too. For characters without a Unicode value this does not always work: copying sometimes gives the right letters, even when the file does not have them. Check the PDF in our check for that.

## How to do it in our tool

[Checking a PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren) is free and needs no account.

1. Check the PDF. The check reports text with characters without a Unicode value.
2. Convert the PDF to HTML. The tool then removes the spaces between the letters itself. It does not always see where one word ends and the next begins: "B e s l u i t v a n" becomes "Besluitvan". Put that space back yourself in the editor.
3. If you still see words with spaces between the letters in a document you converted earlier, choose the line and then **Remove spaces between letters** under **More options**. If you tick several lines, it works on all of them at once. You remove the spaces in a short word yourself.
4. The tool only restores a letter without a Unicode value if the file itself confirms which letter it is. Letters where the tool had to assume which they were are listed in the editor under **Assumed text, proofread**. So read the text in the editor against the page.
5. A character that software cannot read gets a dotted line and a message in the editor. A ligature, such as fi as one character, gets a dotted line and a tip. The button **Replace with plain letters** puts separate letters in its place.
