---
title: "Voetnoten in een toegankelijke PDF"
date: 2026-12-19
slug: "voetnoten-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "voetnoten"
description: "Met een schermlezer wil je van het nootcijfer naar de noot springen en weer terug. In veel PDF's kan dat niet."
---

Met een schermlezer wil je van het nootcijfer naar de noot springen en weer terug. In veel PDF's kan dat niet.

**WCAG-succescriteria:** 1.3.1 Info en relaties (A) en 1.3.2 Betekenisvolle volgorde (A)

## Zo hoort het

Het cijfer in de tekst en de noot horen bij elkaar. Wie kijkt, ziet dat aan het getal: een klein cijfer achter een woord en onderaan de pagina een regel die met hetzelfde cijfer begint. Een schermlezer moet die relatie ook kennen.

In een PDF staat de noot in een /Note-tag. Het cijfer in de tekst staat in een /Reference-tag en verwijst naar die noot. De schermlezer leest de zin dan zonder onderbreking voor, en je kiest zelf of je de noot opzoekt.

## Wat er vaak misgaat

- **De noot staat midden in de zin.** In een PDF uit Word staan het nootcijfer en de hele noottekst soms samen in één link, op de plek van het cijfer. De schermlezer leest de noot dan voor op die plek, midden in de zin. In de 423 getagde PDF's uit onze testverzameling hadden 1.356 noten een noottag. 334 daarvan stonden zo in een link, in 29 documenten. In elk van die 29 documenten stonden alle noten zo.
- **Het cijfer en de noot zijn twee losse getallen.** Je hoort "3" in de zin, en pas onderaan de pagina hoor je een regel die met 3 begint. In 137 van de 694 documenten vonden we een cijfer in de tekst en een noot met hetzelfde getal op dezelfde pagina, 1.456 keer. Bij 589 daarvan had de noot geen eigen noottag.
- **De noot staat op een andere pagina.** Dat gebeurt bij eindnoten achter in het document, en bij een tabel met de toelichting onder de tabel. In de testverzameling vonden we 1.670 cijfers in superscript zonder noot op dezelfde pagina, vooral bij eindnoten en bij tabellen.
- **De nummering begint opnieuw.** Van de 104 documenten met noten op meer dan één pagina begonnen er 24 op een latere pagina weer bij 1.

Een paginanummer lijkt voor software op een noot: een klein getal onderaan de pagina. Van de 2.278 regels die we eerst als noot telden, waren er 434 een paginanummer, zoals "81 van 181". Koppelt software op het getal alleen, dan kan een cijfer in de tekst aan het paginanummer gekoppeld worden.

## Waar je het oplost

Zet de noot op dezelfde pagina als het cijfer, met hetzelfde getal ervoor. Dan kan software ze aan elkaar koppelen. Eindnoten en noten onder een tabel moet iemand met de hand koppelen.

Kijk na het opslaan als PDF in het deelvenster **Tags** van Acrobat waar de Note-tag staat. Staat hij binnen een Link-tag midden in de alinea, dan leest een schermlezer de noot daar voor.

## Zo doe je het in onze tool

Onze PDF-tool is nu in besloten test. [Een PDF controleren met de tool](https://pdf.properaccess.nl/controleren) kan iedereen al, gratis en zonder account.

1. Zet de PDF om naar HTML. De tool koppelt een cijfer in de tekst aan de noot onderaan dezelfde pagina als die met hetzelfde cijfer begint. Dat doet hij alleen als de noot in de PDF al een noottag heeft. In een PDF zonder tags koppelt hij niets. Op de testverzameling maakte de tool zo 896 verwijzingen in 94 documenten. In twee steekproeven van 20 koppelingen vonden we geen fout.
2. Een noot die Word in een link midden in de alinea zette, maakt de tool een eigen noot. Die komt achter de alinea, de lijst of de tabel waarin het cijfer staat. Het cijfer in de tekst wordt een link naar die noot.
3. Kijk de koppelingen na in de editor.
4. Staat de noot op een andere pagina, zoals een eindnoot, of onder een tabel? Dan koppel je hem met de hand. Geef de regel met de noot eerst de tag Note, als hij die nog niet heeft. Selecteer daarna het cijfer in de tekst en kies **Meer opties** en dan **Verwijzing naar noot**. Je kunt meer cijfers naar dezelfde noot laten wijzen, ook vanuit een tabelcel.
