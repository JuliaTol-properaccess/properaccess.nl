---
title: "Images in an accessible PDF"
date: 2026-08-28
slug: "images-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "images"
description: "An image that gives information gets a text alternative for people who cannot see it. If it is only decoration, a screen reader skips it."
---

An image that gives information gets a text alternative for people who cannot see it. If it is only decoration, a screen reader skips it.

**WCAG success criterion:** 1.1.1 Non-text Content (A), 1.3.1 Info and Relationships (A), 1.4.5 Images of Text (AA)

## How it should be

An image has a text alternative, or it is marked as an artifact so that assistive technology skips it.

The problem is the form in between: a /Figure tag without /Alt. The screen reader then knows there is something, but cannot say what.

Whether an image carries information depends on what is around it. An image with text in it can be decorative if the same text is also in the document as text. That is why we judge this in the tag structure and not in a list of separate images.

## What often goes wrong

- An informative image has no text alternative.
- A decorative image is a /Figure in the tree instead of an artifact. An empty /Alt does not solve that: the screen reader finds the image and announces it, sometimes with the file name.
- The alternative was filled in by a program: "afbeelding 12", "image 4".
- The alternative only names the type of image, or is a file name or web address: "photo", "logo", "IMG_1234.jpg".
- An image is drawn on the page and is not in the tag structure anywhere. For a screen reader it does not exist.
- The alternative does not match what is shown, or the image contains text that is nowhere else. Both need a person to check.

## Where you fix it

Add the alternative text to the image in the source file (in Word: right-click, Edit Alt Text) and mark an image that is only layout as decorative.

We built a tool that repairs PDFs. [Check your PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren): it is free, needs no account, and shows per topic what is missing in your PDF.
