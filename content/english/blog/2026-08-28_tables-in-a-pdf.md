---
title: "Tables in an accessible PDF"
date: 2026-08-28
slug: "tables-in-a-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "tables"
description: "With header cells, a screen reader knows for every cell which column and row it belongs to."
---

With header cells, a screen reader knows for every cell which column and row it belongs to.

**WCAG success criterion:** 1.3.1 Info and Relationships (A)

## How it should be

In a data table the header cells are tagged as /TH. You then hear for every cell which column and row it belongs to. Without those headers you hear a series of loose numbers.

A header cell also says which cells it applies to: the column below it or the row next to it. That is called the scope. Word does not put it in the PDF, so you add it afterwards.

Only use a table for data. A table used to arrange text on the page is announced by a screen reader as a table while there is none. If you want to put text side by side, use columns in the layout of your document, and put the text in the order in which it is read.

## What often goes wrong

- A data table has no header cells. 3 times in 43 documents in our audits.
- There is a header cell in a table that should not have a header, for example a table of one cell. A header cell announces that there is content below or next to it, and there is none.
- The table is complex: merged cells, or headers at the top and on the left. Whether a header cell says which column or row it belongs to is something the check can see. Whether every cell is linked to the right header is a judgement.
- A table has header cells at the top and on the left, and a header cell does not say whether it belongs to its column or its row. In such a table this does not follow from the layout, so a screen reader does not know which header belongs to a cell.
- The top left corner cell is empty and tagged as a header cell. According to [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/toegankelijke-pdf-tabellen/) you should not offer an empty header cell: that cell should be an ordinary cell.
- A table that continues on the next page is two tables in the structure. According to [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/toegankelijke-pdf-tabellen/) that is not helpful: a table that continues should be tagged as one table. In our test set of 33 documents: 2 of the 55 tables.
- The table is inside a paragraph tag. According to [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/toegankelijke-pdf-tabellen/) that is not correct, and it happens regularly with tables from InDesign. In our test set, all 6 cases are in one document, made with InDesign.
- A table only serves to put text side by side. A screen reader announces a table while there is no data.
- A row has fewer cells than the other rows, for example a title row or an intermediate row in one cell. A cell can then fall under the wrong column header. In our test set of 694 PDFs we could read 670 documents. In those, 292 of the 3,975 tables have a row with fewer cells. They all have tags from the program the PDF was made with. One table is missing 325 cells.
- To the eye the table has dozens of rows, but the tags contain one row. Each cell contains the values of all rows below each other.
- Each cell is a separate paragraph, without a table around it. You hear separate words and numbers, without a column header. We see this after text recognition and automatic tagging, but also in a PDF that Word tagged itself. In a report from Word with 14 tables, 9 were tagged this way.
- Two tables are tagged as one table, with a row of one cell at the top. The column headers are then wrong or missing.

## Where you fix it

Make the table with the table function and mark the header row: in Word under Table Design, Header Row. A table made with tabs or an image of a table never becomes a table. If you only want text side by side, use columns in the layout and not a table.

We built a tool that repairs PDFs. [Check your PDF with our PDF tool](https://pdf.properaccess.nl/taal/en?terug=/controleren): it is free, needs no account, and shows per topic what is missing in your PDF.
