---
title: "Toegankelijke PDF's maken in InDesign: wat ik in audits tegenkom"
date: 2026-12-03
slug: "toegankelijke-content-in-indesign"
categories:
  - "pdf"
  - "webredactie"
  - "tips-en-tools"
tags:
  - "indesign"
  - "documenten"
  - "pdf"
  - "alt-tekst"
  - "koppen"
description: "Een PDF uit InDesign kan er perfect uitzien en toch onbruikbaar zijn met een schermlezer. Dit zijn de fouten die ik in audits terugzie, en hoe je ze in InDesign voorkomt."
meta_description: "Toegankelijke PDF maken in InDesign? Dit zijn de fouten uit onze audits: koppen, leesvolgorde, alt-tekst en tabellen. Zo voorkom en vind je ze."
keywords:
  - toegankelijk indesign
  - indesign toegankelijke pdf
  - indesign alt-tekst
  - indesign leesvolgorde
  - toegankelijkheidsaudit pdf
image: "/images/blog/indesign-koppen.svg"
---

Als ik een PDF test, kijk ik eerst niet naar de pagina. Ik open het paneel Tags in Acrobat Pro. Daar zie ik wat een schermlezer van het document maakt. Bij een PDF uit InDesign is dat verschil vaak groot: de opmaak is verzorgd, maar in de tags ontbreken koppen, staat de tekst in een vreemde volgorde of is een tabel één lange alinea.

InDesign kan prima toegankelijke PDF's maken. Je moet alleen een paar dingen bewust instellen, want vanzelf gaat het niet. Hieronder staan de fouten die in onze PDF-audits terugkomen, met per fout wat je in InDesign anders doet.

## Eerst: moet het wel een PDF zijn?

Mijn advies is altijd: kan de inhoud als webpagina, maak er dan een webpagina van. HTML is het meest toegankelijke formaat dat er is. Een PDF is pas zinvol als de vaste opmaak echt nodig is, bijvoorbeeld omdat het document ook gedrukt wordt.

Moet het een publicatie blijven, kijk dan ook naar EPUB. Een EPUB is opgebouwd uit HTML. De tekst past zich aan het scherm aan, en de lezer kan de letter vergroten of het contrast aanpassen. Gebruik InDesign niet om HTML te maken. Het kan, maar je krijgt code die slecht aansluit op de rest van je website.

## Fout 1: koppen die alleen groot en vet zijn

Deze bevinding schrijf ik geregeld op bij documenten uit opmaakprogramma's. De kop ziet eruit als een kop, maar in de tags staat een gewone alinea. Een schermlezergebruiker springt van kop naar kop om een document te verkennen. Zonder kop-tags kan dat niet, en moet hij alles van begin tot eind beluisteren.

![](/images/blog/indesign-koppen.svg)

In InDesign los je dit op met paragraafstijlen. Een stijl koppel je aan een tag, en die tag gaat mee in de export:

1. Open Type > Paragraph Styles en maak een nieuwe stijl.
2. Geef de stijl een naam met het niveau erin, zoals "H2 Hoofdstuk". Dan zie je later meteen welke stijl welke kop is.
3. Kies bij Export Tagging bij PDF Tag het niveau, H1 tot en met H6. Vul ook EPUB Tag in.

De opmaak blijft helemaal vrij. Je kunt drie verschillende H2-stijlen maken die er elk anders uitzien. De schermlezer hoort alleen het niveau.

Let ook op het omgekeerde. Ik zie regelmatig dat de titel van het document een H1 is, en de eerste kop daaronder ook. Of dat een decoratief woord in grote letters een kop-tag heeft gekregen. Haal je alle koppen uit het document, dan moet er een logische inhoudsopgave overblijven. Meer niet.

Gebruik de opmaakknoppen in de Control-balk zo min mogelijk. Ze werken sneller dan een stijl, maar ze gaan langs de stijlen heen. Zo ontstaan "nep-koppen".

## Fout 2: de leesvolgorde klopt niet

Een tijdschriftpagina met een kader in de kantlijn, een foto met bijschrift en twee kolommen: voor het oog is de volgorde duidelijk. InDesign weet die volgorde niet. Bij export komt de inhoud vaak in de volgorde waarin hij gemaakt is. Een schermlezer leest dan het kader midden in een zin van de hoofdtekst voor.

![](/images/blog/indesign-leesvolgorde.svg)

De volgorde stel je in via Window > Articles. Sleep de objecten in de goede volgorde naar het paneel. Vink daarna in Article Options de optie <span lang="en">Use for Reading Order in Tagged PDF</span> aan. Vergeet je die stap, dan gebruikt de PDF de volgorde uit het paneel niet.

Loopt een tekst over meerdere kaders, koppel die kaders dan aan elkaar. Klik op het plusje rechtsonder in het eerste kader en daarna in het volgende kader. Losse kaders worden losse stukken tekst. In een audit zie ik dat terug als een alinea die halverwege een zin stopt en ergens anders verdergaat.

![](/images/blog/indesign-tekstkaders.svg)

## Fout 3: afbeeldingen zonder bruikbare alt-tekst

Hier gaat het twee kanten op mis. Een informatieve afbeelding heeft geen alt-tekst, of een decoratieve afbeelding wordt wel voorgelezen, soms met een bestandsnaam als tekst.

![](/images/blog/indesign-alt-tekst.svg)

In InDesign staat de alt-tekst op een plek die je niet zou verwachten. Selecteer het kader van de afbeelding, kies Object > Object Export Options en ga naar het tabblad Alt Text. Kies daar Custom en typ de tekst. Voor een decoratieve afbeelding kies je op het tabblad Tagged PDF de optie Artifact. Dan slaat de schermlezer hem over.

Veranker de afbeelding ook in de tekst. Sleep het blauwe vierkantje rechtsboven in het kader naar de plek in de tekst waar de afbeelding hoort. Zonder anker kan de alt-tekst op een willekeurige plek in de leesvolgorde komen.

Bij een grafiek of schema past de uitleg niet in een korte alt-tekst. Zet de beschrijving dan in de tekst van het document zelf, bij de afbeelding. Daar kan een schermlezergebruiker er gewoon doorheen navigeren, en kun je een lijst of tabel gebruiken.

## Fout 4: tabellen

Tabellen zijn het zwakke punt van InDesign. Ik vind dat de grootste beperking van het programma. Je kunt via Table > Create Table een of meer kopregels instellen, en die komen bij export netjes als kolomkoppen in de PDF. Rijkoppen kun je niet instellen.

Heeft je tabel ook een kolom met kopjes, bijvoorbeeld namen links en cijfers rechts, dan moet je die na de export in Acrobat Pro aanvullen. Doe je dat niet, dan hoort een schermlezergebruiker bij elk getal wel de kolom, maar niet de rij.

Twee dingen die ik ook regelmatig tegenkom:

- Een tabel die alleen is gebruikt om tekst naast elkaar te zetten. Een schermlezer kondigt dan een tabel aan die er niet is. Gebruik voor opmaak kaders of kolommen.
- Samengevoegde cellen in de kopregel. Die kan InDesign niet goed taggen. Houd tabellen zo eenvoudig als het kan, of splits één grote tabel in twee kleine.

## Fout 5: lijsten, kleur en contrast

Typ je zelf een streepje voor elk punt, dan leest een schermlezer de tekst wel voor, maar hoort de gebruiker niet dat het een lijst is. Maak een paragraafstijl met Bullets and Numbering. Dan wordt het bij export een echte lijst.

Contrast meet je, je schat het niet. Gewone tekst heeft minstens 4,5:1 contrast met de achtergrond nodig, grote tekst minstens 3:1. Dat geldt ook voor lijnen en vlakken in een grafiek. En geef informatie nooit alleen met kleur: een rood kader om "dit niet doen" heeft ook de woorden nodig.

## Exporteren

Kies File > Export en dan Adobe PDF (Interactive) voor een document dat vooral online gelezen wordt. Vink daar Create Tagged PDF aan, en <span lang="en">Use Structure for Tab Order</span>.

Gaat het document naar de drukker, kies dan Adobe PDF (Print). Zet Compatibility op Acrobat 6 (PDF 1.5) of hoger en vink Create Tagged PDF, Bookmarks en Hyperlinks aan.

Vul vóór de export bij File > File Info een titel in. Die neemt InDesign mee naar de PDF.

## Controleer je PDF met onze PDF-tool

Een PDF uit InDesign is zelden in één keer klaar. Controleer daarom elke export voordat hij online gaat. Daarvoor hebben we de [PDF-tool van Proper Access](https://pdf.properaccess.nl/) gebouwd. De controles komen uit dezelfde bevindingen die we in onze audits opschrijven.

Op [pdf.properaccess.nl/controleren](https://pdf.properaccess.nl/controleren) controleer je een PDF tot 10 MB, gratis en zonder account. De controle vindt de fouten uit dit artikel:

- tekst die eruitziet als een kop, maar als gewone alinea is getagd;
- een documenttitel als kop van het hoogste niveau, met direct daarna nog zo'n kop;
- een titel die niet wordt getoond, of een taal die ontbreekt;
- afbeeldingen zonder tekstalternatief, of met een bestandsnaam als alt-tekst;
- tabellen zonder kopcellen, en tabellen die alleen voor de opmaak dienen;
- opsommingen die niet als lijst zijn gemarkeerd;
- tekst die buiten de tagstructuur staat.

Daarnaast meet de controle het contrast per tekstkleur. Bij elk punt staat op welke pagina het zit, met een link naar de uitleg in onze kennisbank.

Twee dingen beslist de tool niet voor je: of een alt-tekst beschrijft wat er te zien is, en of de leesvolgorde logisch is. Die loop je zelf na. Kom je er niet uit, dan kan ons team [je PDF repareren](https://pdf.properaccess.nl/pdf-laten-repareren).
