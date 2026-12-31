---
title: "Tags in een toegankelijke PDF"
date: 2026-08-28
slug: "tags-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "tags"
description: "Tags zijn containers voor de informatie die een schermlezer voorleest. Ze zeggen wat een kop, een lijst of een tabel is."
---

Tags zijn containers voor de informatie die een schermlezer voorleest. Ze zeggen wat een kop, een lijst of een tabel is.

**WCAG-succescriterium:** 1.1.1 Niet-tekstuele content, 1.3.1 Info en relaties (alle A)

## Zo hoort het

De tagstructuur is de laag waarin staat wat een kop is, wat een lijst is en in welke volgorde de tekst gelezen wordt. Hulpsoftware leest die laag en niet de pagina.

Zonder tagstructuur hoort iemand met een schermlezer losse tekstfragmenten in de volgorde waarin ze in het bestand staan, en dat is meestal niet de volgorde waarin je ze op de pagina leest. Dit onderwerp is de poort naar alle andere: is er geen tagstructuur, dan valt de rest van de controle weg.

## Wat er vaak misgaat

- Het document heeft helemaal geen tagstructuur. In onze audits kwam dat 10 keer voor in 43 documenten.
- Een deel van het document heeft geen tags. Dat deel bestaat niet voor hulpsoftware, en aan de pagina is niets te zien.
- Een pagina is wel getagd, maar een stuk tekst erop staat buiten de tagstructuur en is ook niet als artefact gemarkeerd (inhoud die een schermlezer met opzet overslaat). Die tekst is niet beschikbaar voor hulpsoftware. Is het een paginanummer of een kopregel, dan hoort hij als artefact gemarkeerd te zijn.
- Informatie staat alleen in de kopregel of de voetregel, bijvoorbeeld een versienummer of een datum. Die regels zijn terecht artefacten, maar daarmee hoort iemand met een schermlezer die informatie nergens. Zet hem ook in de tekst, bijvoorbeeld op het titelblad. Een programma ziet dat niet; dat is mensenwerk.
- Er is wel een tagstructuur, maar het document staat niet als getagd gemarkeerd. Lezers die op dat veld afgaan, negeren de structuur die er is.
- Het document is een scan: er staat geen tekst in, alleen afbeeldingen van tekst. Tags toevoegen lost dat niet op, want er is niets om een tag omheen te zetten. Tekstherkenning maakt er tekst van, maar die tekst kan fouten bevatten en is daarna nog niet getagd. Vraag daarom eerst het originele bestand op, of zet de inhoud op een webpagina. Lukt dat allebei niet, dan is tekstherkenning de eerste stap en niet de laatste.
- Een deel van het document is een scan. Een rapport is getypt, maar het voorblad of de pagina met handtekeningen is gescand. In onze testverzameling van 694 PDF's vonden we 43 documenten met getypte pagina's en pagina's die alleen een afbeelding zijn, samen 186 van zulke pagina's. In 13 documenten was het alleen de eerste of de laatste pagina. Niet elke pagina is een scan: in een steekproef van 46 waren er 15 een foto zonder tekst.
- In een scan staat een logo of een QR-code. De hele pagina is één afbeelding, dus er is geen los object om een tekstalternatief aan te geven.

## Waar je het oplost

Tags komen uit het bronbestand mee. Exporteer uit Word voor Windows met Opslaan als PDF en niet met Afdrukken naar PDF, en zet bij Opties het vinkje voor de documentstructuur voor toegankelijkheid aan. Ook dan levert Word meestal geen PDF op die helemaal in orde is, dus kijk het resultaat altijd na. In InDesign zet je de optie voor een getagde PDF aan. Wat zonder tags is geëxporteerd, is achteraf handwerk in Acrobat.

## Zo doe je het in onze tool

[Een PDF controleren met onze PDF-tool](https://pdf.properaccess.nl/controleren) is gratis en zonder account.

1. Zet de PDF om naar HTML. Is het hele document een scan, dan krijgt elke pagina tekstherkenning. In een document met getypte en gescande pagina's beslist de tool per pagina. Een pagina met weinig tekst, zoals een foto, een ondertekening of een omslag met alleen een titel, blijft dan een afbeelding.
2. Kijk na of elke gescande pagina tekst heeft gekregen, en lees de herkende tekst na tegen de pagina.
3. Staat er een logo of QR-code in de scan, kies dan **Afbeelding uit de PDF halen** en **Een kader op de pagina aangeven**. Geef het kader op in millimeters, of sleep met de muis over de pagina. Het kader wordt een afbeelding met een eigen tekstalternatief. Bij een QR-code zet je in het tekstalternatief waar de code naartoe gaat, bijvoorbeeld de URL.
4. Herkende tekst die helemaal in het kader valt, haalt de tool uit de tekst. Zet die tekst in het tekstalternatief. Tekst die het kader alleen raakt, blijft staan. De editor zegt dan dat je die tekst zelf nakijkt.
