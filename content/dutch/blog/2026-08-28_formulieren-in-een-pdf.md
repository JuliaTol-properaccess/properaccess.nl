---
title: "Formulieren in een toegankelijke PDF"
date: 2026-08-28
slug: "formulieren-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "formulieren"
description: "Een invulveld is pas bruikbaar met een schermlezer als het in de structuur staat en een naam heeft."
---

Een invulveld is pas bruikbaar met een schermlezer als het in de structuur staat en een naam heeft.

**WCAG-succescriterium:** 1.3.1 Info en relaties, 4.1.2 Naam, rol, waarde (allebei A)

## Zo hoort het

Een PDF kan invulvelden bevatten: tekstvakken, keuzerondjes, keuzelijsten en knoppen. Voor wie met de muis invult, is een veld een rechthoek waar je in klikt.

Voor iemand met een schermlezer is een veld pas bruikbaar als twee dingen kloppen: het staat in de structuurboom, zodat de schermlezer het tegenkomt, en het heeft een naam, zodat de lezer weet wat erin moet. Die naam komt uit de sleutel /TU op het veld of uit een /Lbl in de structuur.

## Wat er vaak misgaat

- Een invulveld staat niet in de structuurboom. In onze meting gold dat voor alle drie de documenten met velden.
- Een invulveld heeft geen bruikbare naam. In onze meting: 29 van de 29 velden.
- Het zichtbare label staat niet bij het veld.
- Bij een veld dat de invoer nakijkt, staat nergens wat er wordt verwacht, en een verplicht veld zegt niet dat het verplicht is.

## Waar je het oplost

Geef elk veld een naam en een knopinfo in het programma waarin je het formulier maakt. Die knopinfo is wat een schermlezer voorleest.

Heb je alleen de PDF, dan geef je de velden een naam in [onze PDF-tool](https://pdf.properaccess.nl/). De editor stelt per veld een naam voor. Die haalt hij uit de naam die al in het veld staat, uit het label naast of boven het veld, of uit de kopcellen als het veld in een tabel staat. Jij kijkt de naam na. In de PDF die je daarna exporteert, staat elk veld in de structuur, met die naam. Wil je eerst weten wat er ontbreekt? [Controleer je PDF](https://pdf.properaccess.nl/controleren): dat is gratis en zonder account.

Wil je het formulier naar je website overzetten? Lees dan [Een invulbaar PDF-formulier omzetten naar HTML](/blog/interactief-pdf-formulier-naar-html/).
