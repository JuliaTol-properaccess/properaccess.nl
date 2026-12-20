---
title: "De titel van een toegankelijke PDF"
date: 2026-08-28
slug: "titel-van-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "metadata"
description: "De documenttitel is de naam die een schermlezer voorleest zodra je de PDF opent. Hij staat ook in de titelbalk."
---

De documenttitel is de naam die een schermlezer voorleest zodra je de PDF opent. Hij staat ook in de titelbalk.

**WCAG-succescriterium:** 2.4.2 Paginatitel (A)

## Zo hoort het

Een PDF heeft een documenttitel in de metadata, los van de bestandsnaam. Die titel leest een schermlezer voor zodra je het document opent, en hij staat in de titelbalk van de lezer.

Staat hij er niet, dan hoor je de bestandsnaam, en dat is vaak iets als P416600\_-Grotenhuysweg-asfalteringswerkzaamheden.pdf. De eerste kop op het omslag is niet de documenttitel: dat is tekst op een pagina.

Die twee worden verward, en het verschil bepaalt welke tag de tekst op het titelblad krijgt. In PDF 1.7 bestaat er geen titeltag, en zet je de titel op de pagina om naar een gewone alinea. In PDF 2.0 is er wel een titeltag en gebruik je die. Zo staat het in de [Tagged PDF Best Practice Guide](https://pdfa.org/resource/tagged-pdf-best-practice-guide-syntax/) van de PDF Association.

Staat de titel op het titelblad toch als kop op niveau 1, dan hangt het af van de versie. In PDF 1.7 is dat geen fout zolang de koppen eronder kloppen, al is het niet de beste keuze. Het is wel een fout in PDF 2.0, en ook als direct na de titel nog een kop van niveau 1 staat. Staan er verderop meer koppen van niveau 1, bijvoorbeeld één per hoofdstuk, dan mag dat. Een bestaande PDF 1.7 hoef je hiervoor niet aan te passen.

## Wat er vaak misgaat

- Er is geen titel. Dit is met 21 keer in 43 documenten de meest voorkomende PDF-bevinding in onze eigen audits.
- Er is een titel, maar de instelling om die te tonen staat uit. De lezer toont dan alsnog de bestandsnaam.
- De titel zegt niets: "Document1", "Microsoft Word - brief.docx", of een reeks tekens die geen tekst is.
- De titel beschrijft de inhoud niet. Dat kan een programma niet zien, want zo'n titel ziet er hetzelfde uit als een goede.
- De titel op het titelblad staat op niveau 1, en de kop direct daarna ook. Dan begint de koppenlijst met een dubbele ingang, en lijkt de titel het eerste hoofdstuk.

## Waar je het oplost

De titel is een eigenschap van het bestand en niet de kop op het omslag. In Word zet je hem bij Bestand, Info; in InDesign bij Bestand, Bestandsinfo.

Zelf hebben we een tool gebouwd die PDF's repareert. [Controleer je PDF met onze PDF-tool](https://pdf.properaccess.nl/controleren): dat is gratis en zonder account, en je ziet per onderwerp wat er in je PDF ontbreekt.
