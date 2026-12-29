---
title: "Changing the colour of text and lines on a scanned page"
date: 2026-12-29
slug: "changing-text-colour-on-a-scan"
categories:
  - "pdf"
tags:
  - "pdf"
  - "contrast"
  - "scan"
description: "How to give letters, lines and icons on a scanned page another colour so that they meet the contrast of WCAG 1.4.3 or 1.4.11, and when that does not work."
---

In a scanned page the letters, lines and icons are pixels. The editor of [our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/omzetten) therefore cannot give them another colour as text or as a shape. If something in a scan does not meet the contrast, you mark a frame and choose a colour for what is in it.

**WCAG success criteria:** 1.4.3 Contrast (Minimum) (AA) and 1.4.11 Non-text Contrast (AA)

## When this fits

It fits text on a plain area, such as white letters on a light green bar. Only the letters change. The area and the background keep their colour.

The requirement is 4.5 to 1. Read more in [what WCAG 1.4.3 Contrast (Minimum) means](/en/blog/wcag-1-4-3-contrast-minimum/). In a scan the tool does not know the letter size, so the lower requirement for large text does not apply here.

It also fits lines and icons you need to understand the content, such as the lines in a chart or an arrow in a diagram. For those the requirement is 3 to 1. Read more in [what WCAG 1.4.11 Non-text Contrast means](/en/blog/wcag-1-4-11-non-text-contrast/). A dividing line or a decorative border does not have to meet that contrast. If text next to an icon says the same thing, the icon does not have to meet that contrast either.

If the text is real text in the PDF, read [Colour and contrast in an accessible PDF](/en/blog/colour-and-contrast-in-a-pdf/).

## Making a frame with another colour

1.  Choose **More options** in the toolbar and then **Colour in a frame…**. Under **Page**, choose the page with the scan. This choice is only in the menu when the document has a scanned page.

    ![The editor with the scanned page on the left and the lines on the right. The More options menu is open and the choice Colour in a frame… has focus.](/images/blog/tekstkleur-scan-menu-en.webp)

2.  Under **What gets a different colour?**, choose **Text** or **Lines and icons**.

3.  Mark the frame. Drag with the mouse over the page, or fill in the four measurements under **Frame in millimetres**: **From the left**, **From the top**, **Width** and **Height**. You measure from the top left corner of the page.

    ![The dialog Colour in a frame, page 1. Under What gets a different colour?, Text is selected. On the sample scan, a blue frame sits just around the light yellow letters Sign up before 1 March, inside the light green bar.](/images/blog/tekstkleur-scan-kader-en.webp)

4.  Under **Colour of the letters** or **Colour of the lines and icons**, choose the **Suggestion from the tool**, **Black**, **White** or **Your own colour**. You type your own colour as a hex code, for example #3A7D44.

    ![The fields under Frame in millimetres: from the left 20, from the top 47, width 170 and height 21. Below them Colour of the letters, with Suggestion from the tool (#403e00) selected.](/images/blog/tekstkleur-scan-kleur-en.webp)

5.  Look at **Preview of the colour**. It shows the frame **Now** next to the frame **With the new colour**, with the contrast below in text. Every change to the choice, the frame or the colour gives a new preview.

    ![Preview of the colour. On the left under Now, light yellow letters on light green; on the right under With the new colour, dark brown letters on the same green. Below: Contrast 1.7:1 becomes 4.8:1. Normal text, requirement 4.5:1: passes. Large text, requirement 3:1: passes. The colour #403e00 meets the requirement of 4.5:1.](/images/blog/tekstkleur-scan-voorbeeld-en.webp)

6.  Choose **Save**. The frame then appears under **Frames on this page**. With **Remove** you undo it.

The tool first measures the colour of the letters on the scan. If they have a colour, such as green, the suggestion keeps that hue and makes the colour darker or lighter until the contrast is enough. If that does not work, it becomes black or white. If the letters are white, grey or black without a tint, the suggestion is black or white. If the tool finds no letters in the frame, it makes no suggestion. For lines and icons, too, the suggestion looks for a colour that reaches 4.5 to 1. Then text in that colour meets the requirement as well.

On a scan, white letters can have a light tint of the area around them. The tool then sees a colour. For white letters on a light green bar, for example, the tool suggested a dark grey green (#3a3f39). If you want black or white, choose **Black** or **White**.

If a chosen colour does not meet the requirement, the preview says so and **Save** refuses the colour with a message. For text the requirement is 4.5 to 1, for lines and icons 3 to 1.

## Drawing the frame

For text, draw the frame just around the letters, inside the coloured area. If a letter touches the edge of the frame, that letter also gets the new colour. A shape that runs along a large part of the edge, such as paper or a speech bubble, stays as it is. Check in the preview that every letter has changed colour.

If the text slopes inside an area, a rectangle can end up partly outside that area. Paper that touches the edge of the frame stays as it is. Check in the preview that only the letters have changed colour and that the area and the paper are the same. If so, you can save the frame. If not, remove the frame and draw it smaller.

For lines and icons, draw the frame with some space around them. A filled icon that lies entirely inside the frame gets the new colour. If the frame fits tightly and the icon touches the edge, the tool sees it as an area and finds no icon.

A thin line that runs over the edge of the frame only gets the new colour inside the frame. Outside the frame the line stays as it was. So draw the frame around the whole line. A coloured area that runs over the edge of the frame stays as it is. If there is a coloured area in the frame, the contrast in the preview is measured against the background at the edge of the frame, not against that area. So check in the preview that the lines are also easy to see on the area.

## Text and lines in one frame

For lines and icons, only what has the colour of the lines changes. Black text next to a light blue line stays black. Text in the same colour as the lines does get the new colour. Then choose a colour that reaches 4.5 to 1, because that is the requirement for text. If the colour does not reach it, the preview says so.

If the frame has lines in two colours, the tool chooses the colour with the lowest contrast. The lines in the other colour stay as they are.

If a chart has a legend, give the symbol in the legend and the lines in the chart the same new colour. Choose the same **Your own colour** in both frames. Otherwise the legend no longer matches the chart.

## When it does not work

- Text, lines or icons on a photo or a colour gradient. The tool says the background is not plain and changes nothing.
- A frame for text with paper around it and a large coloured area in the middle. The tool refuses that frame and changes nothing, because the area would get another colour. Draw the frame smaller, inside the area.
- A page with more than one image, or an image the tool cannot read. The tool says there is no scan there and changes nothing.
- A frame without letters. The tool says that no letters were found.
- A frame for lines without lines or icons, or with only an area that touches the edge. The tool says that no lines or icons were found.
- A page that is not a scan. For text that is real text in the PDF, the tool adjusts the colour at each place in the PDF in the original layout. What did not work or could not be measured is listed in the Export dialog.

## What you see in the export

In the PDF in the original layout, the letters, lines or icons in the frame have the new colour. The image of the scan itself stays as it was: the tool places the recoloured part over the scan as a separate image. The tool can only make that PDF if it recognised text in the scan, or if you marked part of the scan as an image. If not, the Export dialog says this PDF cannot be made, and the new colour is in none of the exports. Mark the part of the scan with the text, the lines or the icon as an image; then the PDF in the original layout can be made, and that image also has the new colour in the HTML and in the PDF in a new layout.

If the tool can make the PDF in the original layout, the Export dialog lists the contrast before and after for each frame, with a separate block for frames with lines and icons. If a frame did not get a new colour, it says why.

{{< notice "info" >}}

**Good to know**

The tool only measures the frames you mark. If there is text, a line or an icon with too little contrast elsewhere in the scan, you make a frame for that as well.

This only solves the contrast. The letters remain pixels, so a screen reader does not read them out. A chart or icon also needs a text alternative (WCAG 1.1.1). How a scanned page gets text is explained in [Tags in an accessible PDF](/en/blog/tags-in-a-pdf/).

{{< /notice >}}
