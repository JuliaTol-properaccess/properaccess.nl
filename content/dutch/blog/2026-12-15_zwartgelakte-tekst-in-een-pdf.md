---
title: "Zwartgelakte tekst in een toegankelijke PDF"
date: 2026-12-15
slug: "zwartgelakte-tekst-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "zwartlakken"
description: "Zwartgelakte tekst is tekst die uit een document is gehaald, zoals een naam of een adres. Op die plek staat een zwart vlak."
---

Zwartgelakte tekst is tekst die uit een document is gehaald, zoals een naam of een adres. Op die plek staat een zwart vlak.

**WCAG-succescriterium:** 1.1.1 Niet-tekstuele content (A)

Moet er een naam, een adres of een telefoonnummer uit een PDF? Volg dan dit stappenplan.

{{< notice "info" >}}

**Het grootste gevaar**

Een schermlezer kan tekst onder een zwart vlak voorlezen. Het vlak verbergt de tekst alleen voor wie kijkt. Haal de tekst daarom uit het bestand. Op de plek van het vlak moet een schermlezer "zwartgelakte tekst" voorlezen.

{{< /notice >}}

## Zo ziet het eruit

Zwartlakken betekent: je haalt tekst uit een document die niet iedereen mag lezen. Op die plek komt een zwart vlak. Hieronder twee keer dezelfde brief. Op het scherm zien ze er hetzelfde uit. Een schermlezer leest ze verschillend voor.

### Fout: zwart vlak over de tekst getekend

Op het scherm: Geachte heer \[zwart vlak\],\
De schermlezer leest: "Geachte heer Jansen,"

### Goed: tekst weggehaald en vlak benoemd

Op het scherm: Geachte heer \[zwart vlak\],\
De schermlezer leest: "Geachte heer zwartgelakte tekst,"

Bij Fout staat de naam nog onder het vlak. Bij Goed is de naam weg en heeft het vlak de tekst "zwartgelakte tekst" gekregen.

## Dit werkt niet

- Een zwart vlak over de tekst tekenen, in Word of in een PDF-programma. De tekst blijft eronder staan.
- Letters vervangen door XXXXXX. Een schermlezer leest de letters voor.
- Het document printen en opnieuw scannen. Een schermlezer kan een scan niet voorlezen.

## Zwartlakken in Adobe Acrobat

Zo gaat het in Adobe Acrobat Pro. De functie heet Redigeren.

1.  Bewaar een kopie van het origineel. Na het lakken krijg je de tekst niet terug.
2.  Open de PDF in Acrobat Pro. Kies **Redigeren**. In nieuwere versies staat het onder **Alle tools**, bij **Pdf redigeren**.
3.  Klik op **Eigenschappen**. Kies zwart als opvulkleur. Klik op **OK**.
4.  Kies **Markeren voor redactie** en daarna **Tekst en afbeeldingen**. Selecteer de tekst die weg moet. Er komt een rode rand omheen. De tekst is dan nog niet weg.
5.  Kijk of je alles hebt gemarkeerd. Klik dan op **Toepassen** en op **OK**. Nu is de tekst weg.
6.  Acrobat vraagt of je verborgen gegevens wilt verwijderen. Klik op **Ja** en op **Verwijderen**.
7.  Sla het bestand op onder een nieuwe naam.

Zie je een andere knop? De namen verschillen per versie. Zoek dan naar Redigeren.

Zet je de lakgrond in het vlak, zoals 5.1.2e? Dan moet een schermlezer die ook voorlezen: "zwartgelakte tekst: 5.1.2e". Onze controle herkent zo'n vlak niet. Kijk het dan zelf na.

## Nakijken

1.  Selecteer de tekst rond het zwarte vlak en kopieer hem.
2.  Plak de tekst in een leeg document.
3.  Staat daar tekst die op de pagina zwart is? Dan is die tekst niet weg. Lak hem opnieuw.
4.  Gooi het lege document weg.
5.  Kijk in het deelvenster **Tags** of het zwarte vlak de tekst "zwartgelakte tekst" heeft. Staat het er niet? Voeg het dan toe als alternatieve tekst.

## Zo doe je het in onze tool

Onze PDF-tool is nu in besloten test. [Een PDF controleren met de tool](https://pdf.properaccess.nl/controleren) kan iedereen al, gratis en zonder account.

1.  Controleer de PDF. De controle meldt de zwarte vlakken die hij herkent op de eerste tien pagina's. Niet elk vlak wordt herkend.
2.  Staat er nog tekst onder een vlak? Lak het document dan opnieuw in Acrobat. De tool haalt geen tekst uit je PDF.
3.  Zet het document om naar HTML. Bij elk zwart vlak dat de tool vindt, staat dan "\[zwartgelakte tekst\]". Zo hoort iemand met een schermlezer dat er iets is weggehaald.
4.  Kijk in de editor of dat bij elk zwart vlak staat. Mist het? Typ het dan zelf.
