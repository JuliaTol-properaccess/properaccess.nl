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

## Where you fix it

Make a list with the list button of the program. Dashes or bullets that you type yourself become separate paragraphs that start with a dash.

We built a tool that repairs PDFs. [Check your PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren): it is free, needs no account, and shows per topic what is missing in your PDF.
