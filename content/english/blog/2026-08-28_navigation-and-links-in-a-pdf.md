---
title: "Navigation and links in an accessible PDF"
date: 2026-08-28
slug: "navigation-and-links-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "links"
description: "With bookmarks, a table of contents and links you can jump through a document without going through all of it."
---

With bookmarks, a table of contents and links you can jump through a document without going through all of it.

**WCAG success criterion:** 1.3.1 Info and Relationships, 2.1.1 Keyboard, 2.4.4 Link Purpose (In Context) (all A), 2.4.5 Multiple Ways (AA)

## How it should be

You want to jump through a document instead of going through all of it. That is what bookmarks are for, and a table of contents with reference tags. If a document has headings or more than one page, give it bookmarks.

A link should be in a /Link tag and have a name that is useful to a reader. Someone with a screen reader asks for a list of all links and goes through it, separate from the text around them.

## What often goes wrong

- A clickable area is not in a link tag. The link then only works with a mouse.
- The name of the link says nothing: "read more", "\>\>", or there is no name at all. If it says "Annotation", the link had no text and the tagging filled in that word. Give the link a text in your source file.
- The tab order of the page does not follow the structure of the document. In a fillable form you notice this fastest: you fill in field 1, press tab and end up in field 4. 7 of 33 documents in our measurement.
- A document of more than one page has no bookmarks. Someone who only uses the keyboard then has to go through the document in order to find a chapter. With a screen reader that is only possible via the headings, if there are any.
- The table of contents has no reference tags, and footnotes are not linked to their reference. Both need a person to check.

## Where you fix it

The export creates bookmarks from your headings, so turn that option on. Give every link a name that is clear without the sentence around it, so not "read more".

## How to do it in our tool

[Checking a PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren) is free and needs no account.

If a link in your PDF is in a line with the tag Reference, choose **Make a paragraph with a link** for that line in the editor. The line becomes a paragraph with a link. The tool takes the address from your PDF. If the tool finds no address or more than one, the editor says so.
