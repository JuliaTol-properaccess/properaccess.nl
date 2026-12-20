---
title: "Tabellen in een toegankelijke PDF"
date: 2026-08-28
slug: "tabellen-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "tabellen"
description: "Met kopcellen weet een schermlezer bij elke cel bij welke kolom en rij hij hoort."
---

Met kopcellen weet een schermlezer bij elke cel bij welke kolom en rij hij hoort.

**WCAG-succescriterium:** 1.3.1 Info en relaties (A)

## Zo hoort het

In een gegevenstabel staan de kopcellen als /TH getagd. Dan hoor je bij elke cel bij welke kolom en rij hij hoort. Zonder die koppen hoor je een reeks losse getallen.

Een kopcel zegt ook voor welke cellen hij geldt: de kolom eronder of de rij ernaast. Dat heet het bereik, of scope. Word zet het niet in de PDF, dus dat voeg je achteraf toe.

Gebruik een tabel alleen voor gegevens. Een tabel om tekst op de pagina te schikken, kondigt een schermlezer aan als tabel terwijl er geen is. Wil je tekst naast elkaar zetten, gebruik dan kolommen in de opmaak van je document, en zet de tekst in de volgorde waarin hij gelezen wordt.

## Wat er vaak misgaat

- Een gegevenstabel heeft geen kopcellen. 3 keer in 43 documenten in onze audits.
- Er staat een kopcel in een tabel waar geen kop hoort, bijvoorbeeld een tabel van één cel. Een kopcel kondigt aan dat er inhoud onder of naast staat, en die is er niet.
- De tabel is complex: samengevoegde cellen, of koppen boven én links. Of een kopcel zegt bij welke kolom of rij hij hoort, ziet de controle. Of elke cel aan de juiste kop hangt, is een oordeel.
- Een tabel heeft kopcellen boven en links, en een kopcel zegt niet of hij bij zijn kolom of bij zijn rij hoort. Bij zo'n tabel volgt dat niet uit de vorm, dus weet een schermlezer niet welke kop bij een cel hoort.
- De hoekcel linksboven is leeg en staat als kopcel. Volgens [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/toegankelijke-pdf-tabellen/) mag je geen lege kopcel aanbieden: die cel hoort een gewone cel te zijn.
- Een tabel die doorloopt op de volgende pagina staat als twee tabellen in de structuur. Volgens [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/toegankelijke-pdf-tabellen/) is dat niet handig: een tabel die doorloopt hoort als één tabel getagd te zijn. In onze eerste toetsset van 33 documenten: 2 van de 55 tabellen.
- De tabel staat in een alineatag. Volgens [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/toegankelijke-pdf-tabellen/) is dat niet juist, en komt het regelmatig voor bij tabellen uit InDesign. In die toetsset staan alle 6 gevallen in één document, dat met InDesign is gemaakt.
- Een tabel dient alleen om tekst naast elkaar te zetten. Een schermlezer kondigt een tabel aan terwijl er geen gegevens zijn.
- Een rij heeft minder cellen dan de andere rijen, bijvoorbeeld een titel- of tussenrij in één cel. Een cel kan dan onder de verkeerde kolomkop vallen. In onze testverzameling van 694 PDF's konden we 670 documenten lezen. Daarin hebben 292 van de 3.975 tabellen een rij met minder cellen. Ze hebben allemaal tags van het programma waarmee de PDF gemaakt is. Eén tabel mist 325 cellen.
- Op het oog heeft de tabel tientallen rijen, maar in de tags staat één rij. Elke cel bevat de waarden van alle rijen onder elkaar.
- Elke cel staat als losse alinea, zonder tabel eromheen. Je hoort losse woorden en getallen, zonder kolomkop. Dat zien we na tekstherkenning en automatisch taggen, maar ook in een PDF die Word zelf heeft getagd. In een rapport uit Word met 14 tabellen waren er 9 zo getagd.
- Twee tabellen staan als één tabel getagd, met bovenaan een rij van één cel. De kolomkoppen kloppen dan niet of ontbreken.

## Waar je het oplost

Maak de tabel met de tabelfunctie en wijs de kopregel aan: in Word bij Tabelontwerp, Veldnamenrij. Een tabel van tabs of een afbeelding van een tabel wordt nooit een tabel. Wil je alleen tekst naast elkaar, gebruik dan kolommen in de opmaak en geen tabel.

Zet een titel boven de tabel en niet als rij van één cel in de tabel. Maak van twee tabellen ook twee tabellen, met een alinea ertussen, bijvoorbeeld de titel van de tweede tabel. Elke tabel krijgt een eigen kopregel.

Zelf hebben we een tool gebouwd die PDF's repareert. [Controleer je PDF met onze PDF-tool](https://pdf.properaccess.nl/controleren): dat is gratis en zonder account, en je ziet per onderwerp wat er in je PDF ontbreekt.
