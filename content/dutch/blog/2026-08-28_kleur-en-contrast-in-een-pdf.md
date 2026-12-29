---
title: "Kleur en contrast in een toegankelijke PDF"
date: 2026-08-28
slug: "kleur-en-contrast-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "contrast"
description: "Tekst heeft genoeg contrast met de achtergrond nodig, en informatie mag nooit alleen in kleur zitten."
---

Tekst heeft genoeg contrast met de achtergrond nodig, en informatie mag nooit alleen in kleur zitten.

**WCAG-succescriterium:** 1.4.1 Gebruik van kleur (A), 1.4.3 Contrast (minimum), 1.4.11 Contrast van niet-tekstuele content (allebei AA)

## Zo hoort het

Tekst heeft genoeg contrast met de achtergrond, en informatie zit nooit alleen in kleur. In een grafiek met een legenda die alleen op kleur werkt, valt de hele grafiek weg voor wie kleuren niet onderscheidt.

De kleur van tekst is in een PDF een toestand van de tekenopdracht en de achtergrond is een vorm die eerder is getekend. Wie contrast wil meten, moet de pagina dus tekenen. Onze controle doet dat, op alle pagina's, en meet per plek het contrast van de tekst tegen wat eronder staat. De eis is 4,5 op 1, en 3 op 1 voor tekst van 18 punt of groter, of 14 punt vet. Vet ziet de controle niet, dus tekst van 14 tot 18 punt die 3 op 1 haalt, staat bij te controleren. Tekst in een afbeelding meet hij niet. In de PDF met de originele opmaak geeft onze tool tekst met te weinig contrast een andere kleur. Dat lukt niet altijd, bijvoorbeeld bij tekst op een foto. In het venster Exporteren van de editor zie je welke tekst een andere kleur kreeg. Op een gescande pagina zijn de letters pixels. Daar teken je in de editor een kader en kies je een kleur voor de letters, zie [Tekstkleur op een scan aanpassen](/blog/tekstkleur-op-een-scan-aanpassen/). Of een grafiek alleen op kleur werkt en of lijnen en vlakken genoeg contrast hebben, kijk je zelf na.

## Wat er vaak misgaat

- Het contrast van tekst is te laag. 9 keer in 43 documenten bij kleine tekst, 3 keer bij grote tekst.
- De legenda bij een grafiek of een kaart werkt alleen op kleur.
- Lijnen, balken of knoppen hebben te weinig contrast met wat eromheen staat.

## Waar je het oplost

Dit los je op in het ontwerp en niet in de PDF: geef tekst genoeg contrast met de achtergrond, en zet naast kleur ook een label, een vorm of een arcering.

Zelf hebben we een tool gebouwd die PDF's repareert. [Controleer je PDF met onze PDF-tool](https://pdf.properaccess.nl/controleren): dat is gratis en zonder account, en je ziet per onderwerp wat er in je PDF ontbreekt.
