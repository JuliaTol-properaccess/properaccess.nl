---
title: "Lijsten in een toegankelijke PDF"
date: 2026-08-28
slug: "lijsten-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "lijsten"
description: "Een lijst vertelt een schermlezer hoeveel punten er komen, zodat je erdoorheen kunt springen."
---

Een lijst vertelt een schermlezer hoeveel punten er komen, zodat je erdoorheen kunt springen.

**WCAG-succescriterium:** 1.3.1 Info en relaties (A)

## Zo hoort het

Een lijst in een PDF is een /L-tag met daarin /LI-items, en in elk item een /LBody met de tekst en soms een /Lbl met het opsommingsteken.

Klopt die opbouw, dan meldt een schermlezer "lijst met 7 items" en kun je erdoorheen springen. Klopt hij niet, dan hoor je 7 losse alinea's die met een streepje beginnen.

## Wat er vaak misgaat

- Een opsomming is niet als lijst gemarkeerd. De streepjes staan alleen als teken in de tekst.
- Een lijst zonder items: er staat een /L-tag zonder /LI erin.
- Niet alle items hebben een inhoudstag, dus het /LBody ontbreekt.
- Een lijst in een lijstpunt staat niet meer in dat punt. Alle punten staan dan op één niveau, en je hoort niet welk subpunt bij welk punt hoort.

Geneste lijsten komen veel voor. In onze testverzameling van 694 PDF's konden we 670 documenten lezen, en 154 daarvan hebben een lijst in een lijst (23%). 40 documenten hebben drie niveaus of meer. Bij 606 van de 1.524 binnenste lijsten is de soort anders dan die van de lijst eromheen: een genummerde lijst in een opsomming, of omgekeerd.

## Als je de PDF omzet naar HTML

In HTML telt een genummerde lijst zelf. Dat geeft fouten die in de PDF niet voorkomen:

- Een genummerde lijst gaat verder na een tussenzin: 1 tot 3, een alinea, dan 4 en 5. In HTML moet de tweede lijst bij 4 beginnen. Telt de HTML de punten zelf, dan worden het 1 en 2. De schermlezer moet het nummer voorlezen dat op de pagina staat.
- Een alinea die met "4." begint, wordt een lijstpunt. De lijst telt zelf ook, en dan staat er "4. 4. Tekst".
- Twee lijsten van dezelfde soort staan direct onder elkaar. Software kan er bij het omzetten één lijst van maken. Een schermlezer meldt dan het verkeerde aantal punten.

## Waar je het oplost

Maak een lijst met de lijstknop van het programma. Streepjes of bolletjes die je zelf typt, worden losse alinea's die met een streepje beginnen.

## Zo doe je het in onze tool

[Een PDF controleren met onze PDF-tool](https://pdf.properaccess.nl/controleren) is gratis en zonder account.

In de structuur-editor staan onder **Meer opties**:

- **Nieuwe lijst vanaf dit punt**, als twee lijsten bij het omzetten één lijst zijn geworden.
- **Bij de lijst erboven voegen**, als één lijst in twee stukken is omgezet. Daarna kan het eerste punt van het tweede stuk inspringen.
- **Eerste nummer van de genummerde lijst…**, als een genummerde lijst na een tussenzin doorloopt.
- **Inspringen** en **Terugspringen**, voor een lijst in een lijst.
