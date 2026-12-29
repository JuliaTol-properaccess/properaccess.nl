---
title: "Navigatie en links in een toegankelijke PDF"
date: 2026-08-28
slug: "navigatie-en-links-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "links"
  - "bladwijzers"
description: "Met bladwijzers, een inhoudsopgave en links spring je door een document, zonder alles door te lopen."
---

Met bladwijzers, een inhoudsopgave en links spring je door een document, zonder alles door te lopen.

**WCAG-succescriterium:** 1.3.1 Info en relaties, 2.1.1 Toetsenbord, 2.4.4 Linkdoel (in context) (alle A), 2.4.5 Meerdere manieren (AA)

## Zo hoort het

Je wilt in een document kunnen springen in plaats van alles doorlopen. Daar zijn bladwijzers voor, en een inhoudsopgave met verwijstags. Heeft een document koppen of meer dan één pagina, geef het dan bladwijzers.

Een link hoort in een /Link-tag te staan en een naam te hebben waar een lezer iets aan heeft. Iemand met een schermlezer vraagt een lijst van alle links op en gaat die af, los van de tekst eromheen.

## Wat er vaak misgaat

- Een klikbaar gebied zit niet in een linktag. De link werkt dan alleen met de muis.
- De naam van de link zegt niets: "lees meer", "\>\>", of er is helemaal geen naam. Staat er "Annotation", dan had de link geen tekst en heeft het taggen dat woord ingevuld. Geef de link in je bronbestand een tekst.
- De tabvolgorde van de pagina volgt de structuur van het document niet. Bij een invulbaar formulier merk je dat het snelst: je vult veld 1 in, drukt op tab en komt in veld 4. 7 van 33 documenten in onze meting.
- Een document van meer dan één pagina heeft geen bladwijzers. Wie alleen het toetsenbord gebruikt, loopt het document dan op volgorde door om een hoofdstuk te vinden. Met een schermlezer kan dat alleen via de koppen, als die er zijn.
- De inhoudsopgave heeft geen verwijstags, en voetnoten hangen niet aan hun verwijzing. Een deel van de noten kan software koppelen, de rest is mensenwerk. Meer over noten staat in [Voetnoten in een toegankelijke PDF](/blog/voetnoten-in-een-pdf/).

## Waar je het oplost

Bladwijzers maakt de export uit je koppen, dus zet die optie aan. Geef elke link een naam die ook los van de zin te begrijpen is, dus niet lees meer.

## Zo doe je het in onze tool

[Een PDF controleren met onze PDF-tool](https://pdf.properaccess.nl/controleren) is gratis en zonder account.

Staat een link in je PDF in een regel met de tag Verwijzing, kies dan in de editor bij die regel **Alinea met link maken**. De regel wordt een alinea met een link. Het adres haalt de tool uit je PDF. Vindt de tool geen adres of meer dan één, dan zegt de editor dat.
