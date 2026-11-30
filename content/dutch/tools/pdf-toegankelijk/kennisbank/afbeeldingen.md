---
title: "Afbeeldingen"
meta_title: "Afbeeldingen in een PDF | Kennisbank PDF-toegankelijkheid | Proper Access"
description: "Een afbeelding die informatie geeft, krijgt een tekstalternatief voor wie hem niet ziet. Is hij alleen versiering, dan slaat een schermlezer hem over."
layout: "pdf-kennisbank"
weight: 70
---

Een afbeelding die informatie geeft, krijgt een tekstalternatief voor wie hem niet ziet. Is hij alleen versiering, dan slaat een schermlezer hem over.

WCAG-succescriterium: 1.1.1 Niet-tekstuele content (A), 1.3.1 Info en relaties (A), 1.4.5 Afbeeldingen van tekst (AA)

## Zo hoort het

Een afbeelding heeft een tekstalternatief, of is als artefact gemarkeerd zodat hulpsoftware hem overslaat.

De tussenvorm is het probleem: een /Figure-tag zonder /Alt. De schermlezer weet dan dat er iets staat en kan niet zeggen wat.

Of een afbeelding informatie draagt, hangt af van wat eromheen staat. Julia, 28 augustus 2026: een afbeelding met tekst erin kan decoratief zijn als diezelfde tekst ook als tekst in het document staat. Dat is de reden om dit in de tagstructuur te beoordelen en niet in een lijst met losse afbeeldingen.

## Wat er vaak misgaat

- Een informatieve afbeelding heeft geen tekstalternatief.
- Een decoratieve afbeelding staat als /Figure in de boom in plaats van als artefact. Een lege /Alt lost dat niet op: de schermlezer komt de afbeelding tegen en kondigt hem aan, soms met de bestandsnaam erbij.
- Het alternatief is door een programma ingevuld: "afbeelding 12", "image 4".
- Het alternatief noemt alleen de soort afbeelding, of is een bestandsnaam of webadres: "foto", "logo", "IMG_1234.jpg".
- Een afbeelding wordt op de pagina getekend en staat nergens in de tagstructuur. Voor een schermlezer bestaat hij niet.
- Het alternatief klopt niet met wat er te zien is, of er staat tekst in de afbeelding die nergens anders staat. Allebei mensenwerk.

## Waar je het oplost

Zet de alternatieve tekst bij de afbeelding in het bronbestand (in Word: rechtsklikken, Alt-tekst bewerken) en markeer een afbeelding die alleen opmaak is als decoratief.

## Verder lezen

- [Een PDF controleren op toegankelijkheid](/tools/pdf-toegankelijk/pdf-controleren/)
- [Wat de tool controleert en waar hij ophoudt](/tools/pdf-toegankelijk/wat-we-controleren/)
- [Controleer je PDF](https://pdf.properaccess.nl/controleren)
- [Alle onderwerpen in de kennisbank](/tools/pdf-toegankelijk/kennisbank/)
