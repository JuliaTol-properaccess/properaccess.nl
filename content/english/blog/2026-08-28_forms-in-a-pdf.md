---
title: "Forms in an accessible PDF"
date: 2026-08-28
slug: "forms-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "forms"
description: "A form field can only be used with a screen reader if it is in the structure and has a name."
---

A form field can only be used with a screen reader if it is in the structure and has a name.

**WCAG success criterion:** 1.3.1 Info and Relationships, 4.1.2 Name, Role, Value (both A)

## How it should be

A PDF can contain form fields: text boxes, radio buttons, drop-down lists and buttons. For someone filling it in with a mouse, a field is a rectangle you click in.

For someone with a screen reader, a field can only be used if two things are right: it is in the structure tree, so that the screen reader finds it, and it has a name, so that the reader knows what to enter. That name comes from the /TU key on the field or from a /Lbl in the structure.

## What often goes wrong

- A form field is not in the structure tree. In our measurement this applied to all three documents with fields.
- A form field has no usable name. In our measurement: 29 of the 29 fields.
- The visible label is not linked to the field.
- A field that validates the input does not say anywhere what is expected, and a required field does not say that it is required.

## Where you fix it

Give every field a name and a tooltip in the program in which you make the form. That tooltip is what a screen reader reads out.

If you only have the PDF, you name the fields in [our PDF tool](https://pdf.properaccess.nl/taal/en). The editor suggests a name for every field. It takes that name from the name already in the field, from the label next to or above the field, or from the header cells when the field is in a table. You check the name. In the PDF you then export, every field is in the structure, with that name. Want to know first what is missing? [Check your PDF](https://pdf.properaccess.nl/taal/en?terug=/controleren): it is free and needs no account.
