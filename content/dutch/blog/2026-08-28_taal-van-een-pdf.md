---
title: "De taal van een toegankelijke PDF"
date: 2026-08-28
slug: "taal-van-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "metadata"
description: "De taal van het document bepaalt met welke uitspraak een schermlezer de tekst voorleest."
---

De taal van het document bepaalt met welke uitspraak een schermlezer de tekst voorleest.

**WCAG-succescriterium:** 3.1.1 Taal van de pagina (A), 3.1.2 Taal van onderdelen (AA)

## Zo hoort het

Een schermlezer kiest zijn uitspraak op de ingestelde taal van het document. Staat er geen taal, dan valt hij terug op de taal van het systeem van de lezer, en dan wordt een Nederlands document met een Engelse stem voorgelezen.

Een verkeerd ingestelde taal is erger dan een ontbrekende, want dan gaat het mis zonder dat de terugval nog helpt.

## Wat er vaak misgaat

- Er is geen taal ingesteld. 9 keer in 43 documenten in onze audits.
- De ingestelde taal klopt niet met de tekst, bijvoorbeeld en-US op een Nederlands document.
- De waarde is geen geldige taalcode, zoals nl_NL met een liggend streepje. Een schermlezer doet daar niets mee, dus de uitkomst is die van een leeg veld.
- De taal van het document klopt, maar de meeste tekst staat gemarkeerd als een andere taal, terwijl die tekst in de taal van het document is. Een oorzaak is Word: de taal van de spellingcontrole gaat mee naar de PDF. PowerPoint doet hetzelfde, per woord. In een klant-PDF uit PowerPoint stond Engels op 135 stukken Nederlandse tekst. Een schermlezer leest die tekst met een Engelse uitspraak.

## Waar je het oplost

Stel de taal in het bronbestand in, en apart voor een stuk tekst in een andere taal. In Word gaat dat via Controleren, Taal; in InDesign staat de taal in het tekenvenster. In PowerPoint stel je de taal ook in, voor alle tekst in de presentatie.

## Zo doe je het in onze tool

[Een PDF controleren met onze PDF-tool](https://pdf.properaccess.nl/controleren) is gratis en zonder account.

Word en PowerPoint zetten soms een andere taal op een kop of een alinea. Bij de omzetting naar HTML krijgt daarom alle tekst de taal van het document. Had een alinea in je PDF een andere taal, dan meldt de editor dat. Is de tekst echt in die taal, dan zet je hem met één knop terug. Je kiest in de editor ook zelf de taal van een alinea, of van meer alinea's tegelijk.
