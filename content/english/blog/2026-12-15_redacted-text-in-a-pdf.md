---
title: "Redacted text in an accessible PDF"
date: 2026-12-15
slug: "redacted-text-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "redaction"
description: "Redacted text is text that has been removed from a document, such as a name or an address. In its place there is a black box."
---

Redacted text is text that has been removed from a document, such as a name or an address. In its place there is a black box.

**WCAG success criterion:** 1.1.1 Non-text Content (A)

Does a name, an address or a phone number have to be removed from a PDF? Follow these steps.

{{< notice "info" >}}

**The biggest risk**

A screen reader can read out text below a black box. The box only hides the text from people who look at the page. So remove the text from the file. In the place of the box, a screen reader should read out "redacted text".

{{< /notice >}}

## What it looks like

Redacting means: you remove text from a document that not everyone is allowed to read. In its place comes a black box. Below is the same letter twice. On screen they look the same. A screen reader reads them out differently.

### Wrong: black box drawn over the text

On screen: Dear Mr \[black box\],\
The screen reader reads: "Dear Mr Jansen,"

### Right: text removed and box labelled

On screen: Dear Mr \[black box\],\
The screen reader reads: "Dear Mr redacted text,"

In Wrong, the name is still below the box. In Right, the name is gone and the box has been given the text "redacted text".

## This does not work

- Drawing a black box over the text, in Word or in a PDF program. The text stays below it.
- Replacing letters with XXXXXX. A screen reader reads out the letters.
- Printing the document and scanning it again. A screen reader cannot read a scan.

## Redacting in Adobe Acrobat

This is how it works in Adobe Acrobat Pro. The function is called Redact.

1.  Save a copy of the original. After redacting you cannot get the text back.
2.  Open the PDF in Acrobat Pro. Choose **Redact**. In newer versions it is under **All tools**, at **Redact a PDF**.
3.  Click **Properties**. Choose black as the fill colour. Click **OK**.
4.  Choose **Mark for Redaction** and then **Text & Images**. Select the text that has to go. A red border appears around it. The text is not gone yet.
5.  Check that you have marked everything. Then click **Apply** and **OK**. Now the text is gone.
6.  Acrobat asks whether you want to remove hidden information. Click **Yes** and **Remove**.
7.  Save the file under a new name.

Do you see a different button? The names differ per version. Then look for Redact.

Do you put the ground for the redaction in the box, such as 5.1.2e? Then a screen reader should read that out as well: "redacted text: 5.1.2e". Our check does not recognise such a box. Check it yourself.

## Checking

1.  Select the text around the black box and copy it.
2.  Paste the text into an empty document.
3.  Is there text that is black on the page? Then that text is not gone. Redact it again.
4.  Delete the empty document.
5.  Look in the **Tags** pane whether the black box has the text "redacted text". If it does not, add it as alternative text.

## How to do it in our tool

Our PDF tool is in closed testing. Anyone can already [check a PDF with the tool](https://pdf.properaccess.nl/taal/en?terug=/controleren), for free and without an account.

1.  Check the PDF. The check reports the black boxes it recognises on the first ten pages. Not every box is recognised.
2.  Is there still text below a box? Then redact the document again in Acrobat. The tool does not remove text from your PDF.
3.  Convert the document to HTML. At every black box the tool finds, it then says "\[zwartgelakte tekst\]" (Dutch for redacted text). That way someone with a screen reader hears that something has been removed.
4.  Check in the editor that this is at every black box. Is it missing? Then type it yourself.
