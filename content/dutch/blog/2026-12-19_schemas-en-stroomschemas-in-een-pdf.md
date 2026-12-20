---
title: "Schema's en stroomschema's in een toegankelijke PDF"
date: 2026-12-19
slug: "schemas-en-stroomschemas-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "schema"
description: "In een stroomschema zie je welke beslissing bij welke stap hoort. Een schermlezer vindt alleen losse stukken tekst, in een volgorde die niets betekent."
---

In een stroomschema zie je welke beslissing bij welke stap hoort. Een schermlezer vindt alleen losse stukken tekst, in een volgorde die niets betekent.

**WCAG-succescriteria:** 1.1.1 Niet-tekstuele content (A), 1.3.1 Info en relaties (A) en 1.3.2 Betekenisvolle volgorde (A)

## Zo hoort het

Wat je in het schema ziet, staat ook in de tags: welke stappen er zijn, in welke volgorde, en wat bij elke stap hoort.

Een stroomschema waarin de lijnen recht naar beneden lopen, past in een tabel. Neem een schema met drie banden boven elkaar: stappen, beslissingen en uitkomsten. Van elke stap loopt een lijn naar de beslissing en de uitkomst eronder. Als tabel krijgt elke stap een rij en elke band een kolom, met de naam van de band als kolomkop. Een stap zonder beslissing krijgt een lege cel.

## Wat we tegenkwamen

Het schema dat ons dit liet zien, kwam uit een klantdocument dat in PowerPoint was gemaakt. Zes pagina's met elk een schema in drie banden.

- **De tekst staat door elkaar.** De vakken staan in de tags in een volgorde die niets met het schema te maken heeft. Een schermlezer leest ze in die volgorde voor. Welke beslissing bij welke stap hoort, hoor je niet.
- **De verbanden zijn alleen getekend.** De lijnen tussen de vakken zijn in de PDF tekenopdrachten. Nergens in het bestand staat welk vak met welk vak verbonden is.
- **De namen van de banden hebben spaties tussen de letters.** Ze staan gedraaid langs de linkerkant, en in de tekst staat "S t a p p e n w e r k p r o c e s".

De eerste keer repareerden we zo'n pagina met de hand. Bijna elke regel moest op een andere plek. Achter een stap typten we met welke uitkomst hij verbonden was. Dat werk kost per pagina veel tijd, en een typfout zie je pas als je het schema ernaast legt.

## Waar je het oplost

Schrijf het schema in het bronbestand ook uit, bijvoorbeeld als tabel met een rij per stap. Wie die tabel maakt, moet het schema begrijpen. Software ziet waar de lijnen staan, maar niet wat een lijn betekent.

Zet de tabel direct onder het schema. Geef het schema een kort tekstalternatief dat naar de tabel verwijst, zoals "Stroomschema van het werkproces, uitgeschreven in de tabel hieronder". Staat alles in de tabel, dan kun je het schema ook als decoratief markeren. Anders leest een schermlezer de informatie twee keer voor: een keer uit de tabel en een keer uit de vakken van de tekening.

## Zo doe je het in onze tool

Onze PDF-tool is nu in besloten test. [Een PDF controleren met de tool](https://pdf.properaccess.nl/controleren) kan iedereen al, gratis en zonder account.

1. Zet de PDF om naar HTML en ga in de editor naar een regel op de pagina met het schema.
2. Kies **Meer opties** en dan **Tabel maken van het schema op deze pagina**. De tool zoekt de lijnen die recht naar beneden lopen. Elke lijn die vakken in minstens twee banden verbindt, wordt een rij. Elke band wordt een kolom. Vindt de tool minder dan drie van zulke lijnen, dan geeft hij een melding en verandert er niets.
3. Staan er namen bij de banden, dan worden die de kopregel. Zonder namen komt er geen kopregel. Een kop verzint de tool niet.
4. Twee vakken in dezelfde band van één stap, zoals een beslissing en wie die neemt, komen samen in één cel, met alleen een spatie ertussen. Wil je ze in twee kolommen, dan pas je de tabel daarna aan.
5. De spaties tussen de letters van de bandnamen haalt de tool al bij de omzetting weg. Een naam van twee woorden wordt daarbij één woord, zoals "Stappenwerkproces". De spatie ertussen typ je zelf in de kopcel.
6. Vink **Eerste kolom is kopkolom** aan. Dan hoort de gebruiker bij elke beslissing en uitkomst ook de stap.
7. Controleer de cellen. Klopt de tabel niet, dan zet **Ongedaan maken** de pagina in één keer terug.

De tool herkent alleen lijnen die recht naar beneden lopen. Schuine lijnen, lijnen met een knik en stappen die van links naar rechts in elkaar overgaan herkent hij niet.

We hebben de knop op elke pagina met tekst uit de testverzameling geprobeerd, 14.161 pagina's. Op 48 pagina's kwam er een tabel uit, en geen daarvan was een stroomschema. Het waren tabellen met lijnen tussen de kolommen, kaarten en infographics. Op alle andere pagina's gaf de tool een melding en bleef het document zoals het was. Gebruik de knop daarom alleen op een pagina waar een stroomschema staat.

## Kaarten

Een kaart in een PDF is meestal een afbeelding. In de kaarten die we tegenkwamen, stonden de kaart en de legenda in de afbeelding, soms met de titel erbij. Eén kaart was in drie stroken over de pagina verdeeld. Zo'n kaart heeft een tekstalternatief nodig (1.1.1), zie [Afbeeldingen in een toegankelijke PDF](/blog/afbeeldingen-in-een-pdf/).

In die kaarten zat informatie alleen in kleur (1.4.1), en verschilden lichte vlakken te weinig van de witte achtergrond. Voor zulke vlakken is de eis 3 op 1 (1.4.11). Een tekstalternatief verandert daar niets aan: kleur en contrast pas je aan in het programma waarin de kaart is gemaakt. Meer in [Kleur en contrast in een toegankelijke PDF](/blog/kleur-en-contrast-in-een-pdf/). Welk alternatief bij welke kaart past, lees je in [Kaarten in 35 audits](/blog/kaarten-toegankelijk-wat-misgaat-en-welk-alternatief-werkt/).
