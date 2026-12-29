---
title: "Lists in an accessible PDF"
date: 2026-08-28
slug: "lists-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "lists"
description: "A list tells a screen reader how many items are coming, so you can skip through them."
---

A list tells a screen reader how many items are coming, so you can skip through them.

**WCAG success criterion:** 1.3.1 Info and Relationships (A)

## How it should be

A list in a PDF is an /L tag containing /LI items, and in each item an /LBody with the text and sometimes an /Lbl with the bullet.

If that structure is right, a screen reader announces "list with 7 items" and you can skip through it. If it is not, you hear 7 separate paragraphs that start with a dash.

## What often goes wrong

- A list is not marked as a list. The dashes are only characters in the text.
- A list without items: there is an /L tag with no /LI in it.
- Not all items have a content tag, so the /LBody is missing.
- A list in a list item is no longer inside that item. All items are then on one level, and you cannot hear which sub-item belongs to which item.

Nested lists are common. In our test set of 694 PDFs we could read 670 documents, and 154 of them have a list in a list (23%). 40 documents have three levels or more. In 606 of the 1,524 inner lists, the type differs from that of the list around it: a numbered list in a bulleted list, or the other way round.

## When you convert the PDF to HTML

In HTML a numbered list counts by itself. That causes errors that do not occur in the PDF:

- A numbered list continues after a sentence in between: 1 to 3, a paragraph, then 4 and 5. In HTML the second list has to start at 4. If the HTML counts the items itself, they become 1 and 2. The screen reader should read out the number that is on the page.
- A paragraph that starts with "4." becomes a list item. The list also counts by itself, and then it says "4. 4. Text".
- Two lists of the same type are directly below each other. Software can turn them into one list during the conversion. A screen reader then announces the wrong number of items.

## Where you fix it

Make a list with the list button of the program. Dashes or bullets that you type yourself become separate paragraphs that start with a dash.

## How to do it in our tool

[Checking a PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren) is free and needs no account.

In the structure editor, under **More options**, you find:

- **New list from this item**, when two lists became one list during the conversion.
- **Add to the list above**, when one list was converted in two parts. After that the first item of the second part can be indented.
- **First number of the numbered list…**, when a numbered list continues after a sentence in between.
- **Indent** and **Outdent**, for a list in a list.
