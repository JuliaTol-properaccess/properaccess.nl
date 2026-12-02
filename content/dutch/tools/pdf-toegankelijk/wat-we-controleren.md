---
title: "Wat we controleren, hoe we repareren en hoe we omzetten naar HTML"
meta_title: "Wat de PDF-tool controleert en repareert | Proper Access"
description: "Wat de PDF-tool van Proper Access in een PDF nakijkt, wat hij zelf repareert, hoe hij een PDF omzet naar HTML, en waar hij ophoudt."
weight: 1
---

Deze pagina gaat over hoe de [PDF-tool van Proper Access](/tools/pdf-toegankelijk/) werkt: welke
controles er draaien, wat de reparatie aan je bestand verandert, hoe de tool een PDF omzet naar
HTML, wat de PDF uit die HTML wel en niet kan, en waar de tool bewust stopt. Voor wie wil weten waar
een getal in het verslag vandaan komt.

## Drie dingen die niet hetzelfde zijn

De tool doet een **toets**, een **reparatie** en een **omzetting**, en die staan los van elkaar. De
toets kijkt wat er in je PDF staat en oordeelt daarover. De reparatie zet tags en gegevens in een
nieuw bestand. Hoe je pagina's eruitzien hoort niet te veranderen, en dat controleren we na elke
reparatie. Je verslag draait de toets dan twee keer: één keer over het document zoals het
binnenkwam, en één keer over het document zoals het eruit gaat. Het verschil tussen die twee is wat
er is opgelost. De omzetting maakt van je PDF een webpagina in HTML, die je in de editor verbetert.
Je oorspronkelijke PDF verandert bij geen van de drie.

## De toets

De controles komen uit de kennisbank van Proper Access, waar per scenario staat wat er mis is,
waarom een lezer het merkt en hoe je het oplost. In de lijst met alle problemen staat bij elke
bevinding het WCAG-succescriterium waar hij over gaat.

De tool kent 45 scenario's, en **alle 45 draaien op elk document**. Ze zijn verdeeld over 33
controles die elk hun eigen deel van het bestand nakijken.

### Waar de toets naar kijkt

De toets leest de tagstructuur, de metadata en de tekst zoals hulpsoftware ze tegenkomt. Hij opent
je document niet als beeld en beoordeelt niet wat er staat. In grote lijnen gaat het om:

- **De tagstructuur zelf.** Is er een structuurboom, staat de inhoud erin, en is wat er buiten valt
  als artefact gemarkeerd.
- **Koppen.** Koptags zonder inhoud, en tekst die eruitziet als een kop maar geen koptag heeft. Dat
  tweede werkt op de lettergrootte tegenover de broodtekst.
- **Afbeeldingen.** Een `/Figure` zonder `/Alt` of `/ActualText`, en een alternatief dat een
  programma lijkt te hebben ingevuld, zoals "image 4" of "afbeelding 12".
- **Tabellen.** Tabellen zonder kopcellen, en cellen waarvan de kop niet eenduidig is.
- **Lijsten.** Een `/L` zonder items, items zonder inhoudstag, en alinea's die met een
  opsommingsteken beginnen zonder in een lijst te staan.
- **Leesvolgorde.** De volgorde in de tags tegenover de volgorde op de pagina.
- **Titel, taal en de instellingen van het document.** Een titel in de metadata, een taal op de
  catalogus, en `DisplayDocTitle`, dat bepaalt of een lezer de titel of de bestandsnaam in de
  titelbalk ziet.
- **Invulbare velden.** Een document met velden waarin kopiëren uitstaat: wie gegevens uit het
  document in de velden moet overnemen, kan dan alleen overtypen.
- **Links en invulvelden.** Een link-annotatie die niet in een `/Link`-tag zit, een link zonder
  bruikbare naam, en de tabvolgorde van een pagina met annotaties.

### Het contrast van de tekst

Naast de toets meet de controle het contrast van tekst. Daarvoor tekent hij de pagina's en meet hij
per tekstkleur het contrast tegen wat eronder staat. De eis komt uit WCAG 1.4.3: 4,5 op 1, en 3 op 1
als alle tekst in die kleur 18 punt of groter is. Een kleur die de eis niet haalt tegen een effen
achtergrond, is een fout. Te controleren is hij in twee gevallen: als de tekst op een foto of een
verloop staat, want dan is de achtergrond geen vaste kleur, en als de tekst 14 tot 18 punt is en
3 op 1 wel haalt, want als hij vet is, voldoet hij. Of tekst vet is, zien we niet. Tekst in een
afbeelding meet hij niet, en hij leest de eerste 12 pagina's.

### Drie niveaus

Elke bevinding heeft er één, en het niveau zegt wat de tool weet en niet hoe erg het is.

- **Fout.** De tool heeft vastgesteld dat het niet klopt.
- **Controleren.** Er is een aanwijzing, en of het klopt is een oordeel. Een alternatief dat
  "image 4" heet, is meestal geen alternatief; soms staat er echt een afbeelding met dat bijschrift.
- **Aanbeveling.** Het kan beter, en de tool rekent het niet als fout. Ontbrekende bladwijzers zijn
  daar het voorbeeld van: geef elk document van meer dan één pagina bladwijzers. Bij een document
  van één pagina meldt de tool het niet.

veraPDF kijkt ook of het bestand volgens PDF/UA is opgebouwd. Een punt dat een lezer blokkeert, telt
mee als fout. Een punt dat een lezer kan hinderen, moet een mens nakijken. Een punt dat een lezer
niet merkt, is een aanbeveling.

## De reparatie

Dit zijn de vier grootste stappen van de reparatie, in de volgorde waarin ze draaien.

1. **Tags erin, of opnieuw als de eigen tags te veel missen.** Dat doet OpenDataLoader, een open
   programma dat de tekenopdrachten van elke pagina afloopt en er koppen, alinea's, lijsten en
   tabellen van maakt. Het draait op onze eigen server; je document gaat er niet uit. Heeft het
   document al een tagstructuur, dan blijft die meestal staan. Er zijn twee uitzonderingen. Staan er
   minstens 10 links buiten de tags, en is dat meer dan de helft van alle links, dan tagt
   OpenDataLoader het document opnieuw. Dat gebeurt ook als de helft van de tekst of meer buiten de
   tags staat. Dekt de nieuwe structuur de links of de tekst ook niet, heeft hij minder koppen, of
   gaat er een tekstalternatief van de maker verloren, dan blijft de oude staan. Je verslag noemt dan
   de reden.
2. **Tags eruit die niets aanwijzen.** Een tagger maakt soms een tabel van de rasterlijnen van een
   grafiek. Zo'n rooster van lege cellen kondigt een tabel aan die er niet is, en dat is slechter dan
   geen tabel. Hetzelfde gebeurt met een koptag om alleen een spatie of om niets: die gaat uit de
   structuur, en wat er op het blad stond wordt een artefact. Een kop met alleen een streepje of een
   andere tekening eronder blijft staan.
3. **Kopcellen aanwijzen.** Een tagger maakt van elke cel een `/TD`; welke rij de kop is, weet hij
   niet. Deze stap leest de vormgeving uit de tekenopdrachten en zet alleen om bij duidelijk bewijs:
   een bovenste rij die vet is terwijl de rijen eronder dat niet zijn, of een linkercel die vet is
   terwijl de rest van de rij dat niet is. Vindt de code het lettertype van een beslissende cel niet,
   dan blijft de tabel zoals hij is. Een kop op de verkeerde rij is voor een schermlezer erger dan
   geen kop, want dan wordt elke cel bij een verkeerde kolom genoemd en is er niets aan te zien.
4. **De metadata goedzetten.** De titel, de taal en `DisplayDocTitle`. Bij een document met tags ook
   `MarkInfo` en de PDF/UA-identifier, en die identifier blijft alleen staan als veraPDF daarna niets
   meer vindt. Ze zitten allemaal in het documentwoordenboek of in de metadata, en niet in de
   pagina's, dus aan wat je ziet verandert niets.

Daarna volgen kleinere stappen. Zo komen er bladwijzers uit de koppen als het document ze nodig
heeft en er geen heeft, en krijgt een pagina met links de leesvolgorde als tabvolgorde.

### De beeldcontrole

Na elke reparatie tekenen we elke pagina van het origineel en van het resultaat, en vergelijken we
ze beeldpunt voor beeldpunt. Wijkt het beeld af, dan staat dat in je verslag. De reparatie hoort de
tags te veranderen en niet de bladspiegel, dus een afwijking is een reden om te kijken. Wijzig je
zelf een tekstkleur op het scherm Kleur en contrast, dan hóórt het beeld te veranderen, en dan meldt
de tool het niet als afwijking.

### Wat de reparatie niet verzint

Een titel die nergens in het bestand staat, kan de tool niet weten. Staat er geen titel in, dan
stelt de tool er een voor uit de grootste tekst op pagina 1. Dat voorstel staat in je document, en
in je verslag staat dat het een voorstel is. Klopt de titel, dan druk je op Deze titel klopt; klopt
hij niet, dan schrijf je er zelf een. De taal leidt de tool af uit veelgebruikte woorden, en alleen
als er genoeg van zijn: onder die grens blijft het veld leeg. Een verkeerd ingestelde taal is erger
dan een ontbrekende, want dan leest een schermlezer Nederlandse tekst met een Engelse stem voor.

Wat er op een afbeelding staat, schrijft de reparatie niet. Tagt OpenDataLoader een afbeelding, dan
zet hij er wel "image 1", "image 2" en zo verder bij. Dat is geen beschrijving, en de toets meldt
het in je verslag. Wat er op de afbeelding staat, weet degene die het document maakte.

## De omzetting naar HTML

De omzetting leest de tagstructuur van je PDF en maakt er koppen, alinea's, lijsten, tabellen en
afbeeldingen van. Heeft de PDF geen tags, of staat de helft van de tekst of meer buiten de tags, dan
zet OpenDataLoader er eerst tags in. Dat gebeurt op onze eigen server, in een kopie; je document
gaat er niet uit.

## De structuur-editor

In de editor staan de pagina's van je PDF onder Oorspronkelijk document, en daarnaast de regels van
de HTML. Naast elke regel staat de soort: Kop 1 tot en met Kop 6, Alinea, Opsommingspunt, Genummerd
punt, Citaat, Noot, Tabel of Niet opnemen. Klopt de soort niet, dan kies je een andere. Bij een
afbeelding kies je Afbeelding, Decoratief of Niet opnemen. In een tabel vink je aan of de eerste rij
of de eerste kolom de koppen bevat.

De structuurcontrole in de editor kijkt onder meer of er een titel, een taal en een Kop 1 is, of een
kop een niveau overslaat, of een afbeelding een tekstalternatief heeft en of een tabel kopcellen
heeft. Daarna download je HTML, Word, Markdown of een PDF.

Een tekstalternatief vult de tool nooit zelf in. Staat er korte tekst op een afbeelding, dan toont
de editor die soms als voorstel in het lege veld. Of dat voorstel klopt, kijk je zelf na.

## De PDF uit de HTML

De tool maakt uit de HTML een nieuwe PDF met tags. Dat gebeurt met WeasyPrint, op onze eigen server.
Die PDF ziet er anders uit dan je oorspronkelijke PDF: de opmaak komt uit de HTML, met één
lettertype voor het hele document.

Voordat je de PDF downloadt, controleert de tool een paar punten. Een afbeelding zonder
tekstalternatief en een kop die een niveau overslaat houden de download tegen, als je ze in de
editor kunt oplossen. Kan dat niet, dan komt de PDF er wel, en zegt het scherm op welk punt hij niet
voldoet.

Een paar dingen gaan in de PDF verloren:

- **Samengevoegde cellen.** In de PDF krijgt dan niet elke cel de goede kopcel mee. In de HTML en in
  Word staan ze wel goed.
- **Een taalwissel in de tekst.** Een Engelse zin in een Nederlands document krijgt in de PDF de taal
  van het document.
- **Een afbeelding in een alinea of tabelcel zonder tekstalternatief.** Die kun je in de editor nog
  niet bewerken. In de PDF staat op die plek de tekst "Afbeelding zonder tekstalternatief".
- **Decoratieve afbeeldingen.** Die komen niet in de PDF. De tekst eromheen blijft staan.

Geen melding bij het downloaden betekent dus niet dat de PDF aan PDF/UA voldoet.

## Waar de tool ophoudt

Het meeste van wat een document toegankelijk maakt, is een oordeel over de inhoud. Daar komt de tool
niet aan. Een programma kan dat niet weten.

- **Of een alternatief het goede alternatief is.** De tool ziet dat er tekst staat, niet of die
  tekst de afbeelding dekt.
- **Of een kop op het goede niveau staat.** Dat de niveaus oplopen zegt niets over de opbouw van je
  verhaal.
- **Of de leesvolgorde klopt.** De tool ziet dat de tagvolgorde afwijkt van de volgorde op de
  pagina. Welke van de twee de goede is, weet de schrijver.
- **Of de titel het document dekt.** Een titel die volgens de regels klopt, kan de verkeerde titel
  zijn.
- **Kleur in een grafiek of kaart, en tekst in een afbeelding.** Of een grafiek of kaart alleen op
  kleur werkt en of lijnen en vlakken genoeg contrast hebben, meet de tool niet. Het contrast van
  tekst in een afbeelding ook niet. Dat kijkt een mens na.

## Wat dit niet is

Wij toetsen aan wat een bezoeker merkt, en de nummers in je verslag verwijzen naar
WCAG-succescriteria. Dit is geen PDF/UA-verklaring en geen conformiteitsverklaring. Wat PDF/UA en
het Matterhorn-protocol voor je document betekenen, staat in
[wat is PDF/UA](/tools/pdf-toegankelijk/pdf-ua/).

Het is ook geen vervanging van een audit. Een audit is werk van een auditor die je document leest,
met een schermlezer doorloopt en er een oordeel over geeft. Deze tool haalt daar het deel uit dat
een machine kan doen, zodat er tijd overblijft voor de rest.

{{< button label="Tool aanvragen" link="https://pdf.properaccess.nl/aanvragen" >}}
