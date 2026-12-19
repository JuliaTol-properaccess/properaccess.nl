---
title: "Waarom een PDF toegankelijk maken zo lastig is"
date: 2026-12-19
slug: "waarom-een-pdf-toegankelijk-maken-lastig-is"
draft: true
categories:
  - "pdf"
tags:
  - "pdf"
description: "Wat je op de pagina ziet, staat niet altijd zo in het bestand. Een overzicht van de lastige situaties die we tegenkomen in PDF's van klanten."
---

Wat je op de pagina ziet, staat niet altijd zo in het bestand. Een PDF bewaart waar een letter staat en hoe hij eruitziet. Wat de letter is en bij welk woord hij hoort, staat er niet altijd in.

In een PDF die een klant uit PowerPoint had gemaakt, stond op de dia het woord "Stappen". In het bestand stond "S t a p p e n", met een spatie tussen elke letter. Een schermlezer spelde het woord letter voor letter. Dat gebeurde in dat ene document op 24 plekken. Op het scherm was er niets van te zien.

In dit artikel staan de situaties die wij het lastigst vinden. Per onderwerp linken we naar een artikel met de uitleg. Komen we in een nieuwe batch PDF's iets tegen, dan vullen we dit overzicht aan.

## Wat een schermlezer nodig heeft

Een schermlezer gebruikt de tags: een verborgen structuur die zegt wat een kop is, wat een lijst is en in welke volgorde alles gelezen wordt. Daarnaast moet de tekst zelf leesbaar zijn voor software. Hoe dat werkt, lees je in [Tags in een toegankelijke PDF](/blog/tags-in-een-pdf/).

De meeste problemen hieronder ontstaan tussen die twee lagen. De pagina klopt, de tags of de tekst eronder niet.

## Lijsten

Een lijst in een lijst raakt vaak zijn niveau kwijt. Dan hoor je niet meer welk subpunt bij welk punt hoort. In onze testverzameling van 694 PDF's hadden 154 van de 670 documenten die we konden meten een geneste lijst. Dat is 23%. Vaak is de binnenste lijst van een andere soort: genummerd in een lijst met opsommingstekens.

Twee lijsten die direct onder elkaar staan, worden soms één lijst. Een genummerde lijst die na een tussenzin verdertelt bij 4, kan bij het omzetten weer bij 1 beginnen. Lees meer in [Lijsten in een toegankelijke PDF](/blog/lijsten-in-een-pdf/).

## Tabellen

Een tabel ziet er op de pagina netjes uit. In de tags kan het een reeks losse alinea's zijn, of één rij waarin alle waarden van tientallen rijen zitten. Dan hoort een schermlezergebruiker losse woorden en getallen.

Ook een echte tabel gaat mis. In onze testverzameling vonden we 290 tabellen waarin een rij minder cellen heeft dan de rest. Een cel kan dan onder de verkeerde kolomkop vallen. In 561 van de 3.191 tabellen zaten samengevoegde cellen of meer dan één koprij. Lees meer in [Tabellen in een toegankelijke PDF](/blog/tabellen-in-een-pdf/).

## Voetnoten

Word zet een voetnoot soms als één link midden in de alinea, met het nootcijfer en de hele noottekst erin. Een schermlezer leest de noot dan midden in de zin voor. In de 423 getagde PDF's uit onze testverzameling hadden 1.356 noten een noottag. 334 daarvan stonden zo in een link, in 29 documenten.

Een ander probleem: het cijfer in de tekst en de noot onderaan de pagina zijn twee losse getallen. Je kunt niet van het cijfer naar de noot springen en terug. Bij eindnoten staat de noot niet eens op dezelfde pagina. Meer hierover lees je in [Voetnoten in een toegankelijke PDF](/blog/voetnoten-in-een-pdf/).

## Schema's en stroomschema's

Een stroomschema uit PowerPoint bestaat uit blokken tekst en getekende lijnen. Wie kijkt, ziet welke stap na welke beslissing komt. In het bestand staan de blokken in willekeurige volgorde en de lijnen zijn alleen tekeningen. De verbanden zijn voor een schermlezer niet te vinden.

Zo'n schema moet iemand opnieuw opschrijven, bijvoorbeeld als tabel met een rij per stap. Welke tabel klopt, kan alleen iemand bepalen die het schema begrijpt. Hoe dat in onze tool gaat, en wat er met kaarten misgaat, staat in [Schema's en stroomschema's in een toegankelijke PDF](/blog/schemas-en-stroomschemas-in-een-pdf/).

## Tekst en tekens

Behalve de spaties tussen letters uit het begin van dit artikel zien we tekens zonder Unicode-waarde. Op het scherm staan gewone letters. In het bestand staat niet welke letter het is, dus software moet raden. In één klant-PDF gold dat voor 10.663 van de 11.166 tekens. Lees meer in [Tekst en leesvolgorde in een toegankelijke PDF](/blog/tekst-en-leesvolgorde-in-een-pdf/).

## Taal

PowerPoint geeft de taal van de spellingcontrole per woord mee aan de PDF. Stond die op Engels, dan leest een schermlezer Nederlandse tekst met een Engelse uitspraak. In de PDF met "S t a p p e n" uit het begin van dit artikel stond Engels op 135 elementen. Lees meer in [De taal van een toegankelijke PDF](/blog/taal-van-een-pdf/).

## Kop- en voettekst

Een kop- of voettekst die als gewone tekst getagd is, hoor je op elke pagina opnieuw, midden in de lopende tekst. In 11 van de 415 getagde documenten die we maten, vonden we 438 van zulke blokken. Lees meer in [Tags in een toegankelijke PDF](/blog/tags-in-een-pdf/).

## Inhoudsopgave

Een inhoudsopgave ziet eruit als een lijst met hoofdstukken en paginanummers. In de tags is het soms een tabel of een reeks losse alinea's, zonder links. Dan kun je niet naar een hoofdstuk springen. Lees meer in [Navigatie en links in een toegankelijke PDF](/blog/navigatie-en-links-in-een-pdf/).

## Een scan tussen getypte pagina's

Een rapport is getypt, maar het voorblad of de pagina met handtekeningen is gescand. Die pagina is een afbeelding en een schermlezer slaat hem over. In onze testverzameling vonden we 43 documenten met getypte pagina's en pagina's die alleen een afbeelding zijn, samen 186 van zulke pagina's. Niet elke pagina is een scan; er zitten ook foto's tussen. Staat er een logo of QR-code in de scan, dan is er geen los object om een tekstalternatief aan te geven. Lees meer in [Tags in een toegankelijke PDF](/blog/tags-in-een-pdf/).

## Zwartgelakte tekst

Een zwart vlak over een naam of adres verbergt de tekst niet altijd. Staat de tekst er nog onder, dan leest een schermlezer hem voor. In een scan zit het vlak in de afbeelding, en lijkt een foto of pictogram er soms op. Lees meer in [Zwartgelakte tekst in een toegankelijke PDF](/blog/zwartgelakte-tekst-in-een-pdf/).

## Waarom het programma uitmaakt

Word, PowerPoint en InDesign maken elk hun eigen fouten. De voetnoot in een link komt uit Word. De spaties tussen letters en de taal per woord komen uit PowerPoint. Een tabel binnen een alinea vonden we in een PDF uit InDesign. Wie weet waar een PDF vandaan komt, weet waar hij moet zoeken.

Het beste los je het op in het brondocument, voordat je de PDF maakt. Voor InDesign lees je hoe in [Toegankelijke PDF's maken in InDesign](/blog/toegankelijke-content-in-indesign/). Kan dat niet meer, lees dan [Tags toevoegen aan een PDF](/blog/tags-toevoegen-aan-een-pdf/).

## Wat een tool kan en wat een mens moet doen

Een tool vindt veel van deze situaties en lost een deel zelf op. Spaties tussen letters, een voetnoot in een link en een kop- of voettekst zijn te herkennen.

Andere keuzes kan alleen iemand maken die het document kent. Welke cel een kopcel is. Wat een afbeelding betekent. Hoe een stroomschema in woorden gaat. Daarom kijkt bij ons altijd een mens na wat de tool heeft gedaan.

## Zelf controleren of laten repareren

Wil je weten hoe jouw PDF ervoor staat? [Controleer je PDF](https://pdf.properaccess.nl/controleren) met onze tool. Wil je dat ons team de PDF toegankelijk maakt, lees dan hoe we [je PDF repareren](https://pdf.properaccess.nl/pdf-laten-repareren).

*Bijgewerkt op 19 december 2026.*
