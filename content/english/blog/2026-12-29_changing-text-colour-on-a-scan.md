---
title: "Changing the text colour on a scanned page"
date: 2026-12-29
slug: "changing-text-colour-on-a-scan"
categories:
  - "pdf"
tags:
  - "pdf"
  - "contrast"
  - "scan"
description: "How to give the letters on a scanned page another colour so that they meet the contrast of WCAG 1.4.3, and when that does not work."
---

In a scanned page the letters are pixels. The editor of [our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/omzetten) therefore cannot give them another colour as text. If text in a scan does not meet the contrast, you mark a frame and choose a colour for the letters in it.

**WCAG success criterion:** 1.4.3 Contrast (Minimum) (AA)

## When this fits

It fits text on a plain area, such as white letters on a light green bar. Only the letters change. The area and the background keep their colour.

The requirement is 4.5 to 1. Read more in [what WCAG 1.4.3 Contrast (Minimum) means](/en/blog/wcag-1-4-3-contrast-minimum/). In a scan the tool does not know the letter size, so the lower requirement for large text does not apply here.

If the text is real text in the PDF, read [Colour and contrast in an accessible PDF](/en/blog/colour-and-contrast-in-a-pdf/).

## Making a frame with another text colour

1.  Choose **More options** in the toolbar and then **Text colour in a frame…**. Under **Page**, choose the page with the scan. This choice is only in the menu when the document has a scanned page.

    ![The editor with the scanned page on the left and the lines on the right. The More options menu is open and the choice Text colour in a frame… has focus.](/images/blog/tekstkleur-scan-menu-en.webp)

2.  Mark the frame. Drag with the mouse over the page, or fill in the four measurements under **Frame in millimetres**: **From the left**, **From the top**, **Width** and **Height**. You measure from the top left corner of the page.

    ![The dialog Text colour in a frame, page 1, with a sample scan. A blue frame sits just around the light yellow letters Sign up before 1 March, inside the light green bar.](/images/blog/tekstkleur-scan-kader-en.webp)

3.  Under **Colour of the letters**, choose the **Suggestion from the tool**, **Black**, **White** or **Your own colour**. You type your own colour as a hex code, for example #3A7D44.

    ![The fields under Frame in millimetres: from the left 20, from the top 47, width 170 and height 21. Below them Colour of the letters, with Suggestion from the tool (#453d00) selected.](/images/blog/tekstkleur-scan-kleur-en.webp)

4.  Look at **Preview of the colour**. It shows the frame **Now** next to the frame **With the new colour**, with the contrast below in text. Every change to the frame or the colour gives a new preview.

    ![Preview of the colour. On the left under Now, light yellow letters on light green; on the right under With the new colour, dark brown letters on the same green. Below: Contrast 1.8:1 becomes 5.0:1, requirement 4.5:1. The colour #453d00 meets the requirement.](/images/blog/tekstkleur-scan-voorbeeld-en.webp)

5.  Choose **Save**. The frame then appears under **Frames on this page**. With **Remove** you undo it.

The tool first measures the colour of the letters on the scan. If they have a colour, such as green, the suggestion keeps that hue and makes the colour darker or lighter until the contrast is enough. If that does not work, it becomes black or white. If the letters are white, grey or black without a tint, the suggestion is black or white. If the tool finds no letters in the frame, it makes no suggestion.

On a scan, white letters can have a light tint of the area around them. The tool then sees a colour. For white letters on a light green bar, for example, the tool suggested a dark grey green (#3a3f39). If you want black or white, choose **Black** or **White**.

If a chosen colour does not reach 4.5 to 1, the preview says so and **Save** refuses the colour with a message.

## Drawing the frame

Draw the frame just around the letters, inside the coloured area. If a letter touches the edge of the frame, that letter also gets the new colour. A shape that runs along a large part of the edge, such as paper or a speech bubble, stays as it is. Check in the preview that every letter has changed colour.

If the text slopes inside an area, a rectangle can end up partly outside that area. Paper that touches the edge of the frame stays as it is. Check in the preview that only the letters have changed colour and that the area and the paper are the same. If so, you can save the frame. If not, remove the frame and draw it smaller.

## When it does not work

- Text on a photo or a colour gradient. The tool says the background is not plain and changes nothing.
- A frame with paper around it and a large coloured area in the middle. The tool refuses that frame and changes nothing, because the area would get another colour. Draw the frame smaller, inside the area.
- A page with more than one image, or an image the tool cannot read. The tool says there is no scan there and changes nothing.
- A frame without letters. The tool says that no letters were found.
- A page that is not a scan. For text that is real text in the PDF, the tool adjusts the colour at each place in the PDF in the original layout. What did not work or could not be measured is listed in the Export dialog.

## What you see in the export

In the PDF in the original layout, the letters in the frame have the new colour. The image of the scan itself stays as it was: the tool places the recoloured part over the scan as a separate image. The tool can only make that PDF if it recognised text in the scan, or if you marked part of the scan as an image. If not, the Export dialog says this PDF cannot be made, and the new colour is in none of the exports. Mark the part of the scan with the text as an image; then the PDF in the original layout can be made, and that image also has the new colour in the HTML and in the PDF in a new layout.

If the tool can make the PDF in the original layout, the Export dialog lists the contrast before and after for each frame. If a frame did not get a new colour, it says why.

{{< notice "info" >}}

**Good to know**

The tool only measures the frames you mark. If there is text with too little contrast elsewhere in the scan, you make a frame for that as well.

This only solves the contrast. The letters remain pixels, so a screen reader does not read them out. How a scanned page gets text is explained in [Tags in an accessible PDF](/en/blog/tags-in-a-pdf/).

{{< /notice >}}
