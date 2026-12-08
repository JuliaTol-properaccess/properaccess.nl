---
title: "Kaarten in 35 audits: wat er misgaat en welk alternatief werkt"
date: 2026-12-08
slug: "kaarten-toegankelijk-wat-misgaat-en-welk-alternatief-werkt"
categories:
  - "wcag-uitgelegd"
tags:
  - "kaarten"
  - "1.1.1"
  - "1.4.1"
  - "1.4.11"
  - "2.1.1"
  - "4.1.2"
description: "In 2025 en 2026 onderzochten we 35 websites en apps met een kaart. Wat er het vaakst misging, wat wel en niet onder de wettelijke uitzondering valt, en welk alternatief voor een kaart werkt."
meta_title: "Toegankelijke kaarten: uitzondering, fouten en alternatieven"
meta_description: "35 websites en apps met een kaart onderzocht. Wat valt onder de uitzondering voor kaarten, wat niet, en welk alternatief werkt? Met voorbeelden uit onze audits."
keywords:
  - "toegankelijke kaarten"
  - "kaart toegankelijk maken"
  - "alternatief voor kaart WCAG"
  - "kaart uitzondering toegankelijkheid"
  - "uitzondering online kaarten BDTO EAA"
---

"Map marker. Map marker. Map marker."

Meer las de schermlezer niet voor op een kaart die we in november onderzochten. Bij elke locatie stond een cirkeldiagram. Welke locatie het was en wat het diagram liet zien, hoorde je niet.

Op 25 november was ik bij een bijeenkomst over toegankelijke kaarten, georganiseerd door [Gebruiker Centraal](https://www.gebruikercentraal.nl/evenementen/) en [Esteem](https://www.esteem.digital/). Bram Duvigneau sprak er over kaarten, en het Kadaster ook. Ik ging naar huis met één gedachte: op een kaart staat ontzettend veel informatie. Waar is het loket, welke straat is afgesloten, welke kavel is nog vrij. En juist kaarten heeft de wetgever uitgezonderd. Veel mensen die ik sprak vinden het vreemd.

Daarom heb ik onze eigen rapporten van 2025 en 2026 erbij gepakt. In 35 van de onderzochte websites en apps zat een kaart: een kaartviewer met lagen, een kaart met meetpunten of winkels, een kaart in een app, of een kaart in een PDF.

## Wat we het vaakst vonden

Geteld per website of app:

- Te weinig contrast van vlakken, lijnen en pictogrammen: 18 van de 35.
- Knoppen en punten zonder naam of zonder de juiste rol: 16 van de 35.
- Alleen kleur draagt de informatie: 16 van de 35.
- Geen tekstalternatief: 12 van de 35.
- Interactieve elementen niet met het toetsenbord te bedienen: 11 van de 35.
- Focus onzichtbaar, of in een onlogische volgorde: 7 van de 35.
- Bij inzoomen verdwijnt de kaart of een deel van de bediening: 5 van de 35.
- Engelse namen in een Nederlandse kaart: 5 van de 35.

## De uitzondering: wat staat er in de wet?

Er staat een uitzondering voor kaarten in twee Europese richtlijnen. De eerste is richtlijn (EU) 2016/2102, waar het Besluit digitale toegankelijkheid overheid (BDTO) uit voortkomt. Artikel 1, lid 4, onder d, zondert uit:

> onlinekaarten en -karteringsdiensten, voor zover essentiële informatie op een toegankelijke, digitale wijze wordt verstrekt in het geval van voor navigatie bestemde kaarten

De tweede is de European Accessibility Act (EAA), richtlijn (EU) 2019/882. Artikel 2, lid 4, onder c, zegt bijna hetzelfde. Ben je een bedrijf, dan geldt de uitzondering dus ook voor jou.

Lees die zin twee keer. Er staat geen "kaarten hoeven niet toegankelijk te zijn". Er staat een voorwaarde in, en die gaat over kaarten voor navigatie.

## Wat valt onder de uitzondering, en wat niet?

De eerste vraag bij elke kaart is: waar is hij voor? [DigiToegankelijk](https://www.digitoegankelijk.nl/aan-de-slag/tips/online-kaarten) maakt hetzelfde onderscheid.

Een kaart voor navigatie laat zien waar iets is. Het adres van een vestiging, het werkgebied van een dienst, de dichtstbijzijnde bushalte. De kaart zelf hoeft niet toegankelijk te zijn, maar de essentiële informatie moet er ook op een andere, toegankelijke manier zijn. Overweging 29 van de richtlijn van 2016 noemt daar voorbeelden van: "postadressen en nabije haltes van het openbaar vervoer of de namen van plaatsen of gebieden".

Een paar voorbeelden van kaarten voor navigatie:

- de vestigingen van een bank of de winkels van een keten;
- het stembureau bij jou in de buurt;
- een omleiding bij wegwerkzaamheden;
- de kaart met kavels uit onze audits. Hij laat zien welke kavel waar ligt en of je hem nog kunt kopen.

Over die laatste twijfelde ik. Je kunt de kaart met kavels ook zien als een kaart die iets beschrijft. Hij toont de status van stukken grond, zoals een bodemkaart de samenstelling van de bodem toont. Dan zou hij helemaal onder de uitzondering vallen.

Toch reken ik hem tot de kaarten voor navigatie. Wie een kavel wil kopen, moet weten welke kavel waar ligt en of hij nog te koop is. Zonder alternatief kan iemand met een schermlezer geen kavel kiezen. DigiToegankelijk noemt dit voorbeeld niet, dus dit is onze lezing. Zie jij het anders, dan hoor ik dat graag.

Een kaart die iets beschrijft valt helemaal onder de uitzondering. DigiToegankelijk noemt de samenstelling van de bodem en de neerslag in een gebied. Ook een historische kaart hoort hierbij. Een alternatief is wettelijk niet verplicht. Wij adviseren er toch een, want anders weet iemand met een schermlezer niets van wat de kaart laat zien.

Wat nooit onder de uitzondering valt:

- De pagina rond de kaart. Koppen, tekst, het zoekveld, de lijst ernaast, het paneel dat opent als je op een punt klikt.
- De legenda en de bronvermelding. DigiToegankelijk schrijft het letterlijk: "De informatie gerelateerd aan de kaart, zoals bronvermelding, legenda etc. valt niet niet onder wettelijke uitzondering."
- Het alternatief. Een lijst naast de kaart is gewone inhoud, en die toets je volledig.
- Een toetsenbordval. Kom je met Tab in de kaart en niet meer terug, dan kun je de rest van de pagina niet meer bereiken. Dat mag ook in een uitgezonderde kaart niet. Hetzelfde geldt voor geluid dat vanzelf start, voor bewegende inhoud die je niet kunt stoppen, en voor flitsen.

Wat ertussenin zit, zijn de knoppen van de kaart zelf: inzoomen, uitzoomen, een laag aan- of uitzetten. DigiToegankelijk schrijft dat de kaartapplicatie "zo toegankelijk mogelijk" moet zijn, met genoeg contrast en bediening met het toetsenbord. Wij toetsen die knoppen als gewone knoppen. Het zijn knoppen, en ze staan op een pagina waar iedereen bij moet kunnen.

Wij zetten kaarten daarom niet "buiten scope" in een rapport. Wat in de kaart zelf misgaat, melden we wel, met erbij dat de uitzondering geldt. De opdrachtgever weet dan wat er speelt. Wat buiten de uitzondering valt, keuren we af zoals op elke andere pagina.

## Wat WCAG over kaarten zegt

WCAG noemt kaarten op één plek apart. Bij succescriterium 1.4.10 Reflow hoeft inhoud die een indeling in twee richtingen nodig heeft, niet in één kolom te passen. De toelichting noemt als voorbeeld <span lang="en">"images required for understanding (such as maps and diagrams)"</span>.

Een kaart mag bij 400% zoom dus in twee richtingen scrollen. Verdwijnen mag hij niet. Dat zagen we in april: bij 400% was de kaart weg, en kon je er geen bedrijf meer mee opzoeken.

## Elke kaart heeft een naam nodig

Een schermlezer moet weten dat er een kaart staat, en wat voor kaart. Hoe je dat regelt, hangt af van hoe de kaart op de pagina staat.

De kaart is een afbeelding. Geef hem een tekstalternatief, bijvoorbeeld in het `alt`-attribuut. Schrijf erin wat voor kaart het is: "Kaart van de kavels in de nieuwe wijk, met de status per kavel". Dit valt onder succescriterium 1.1.1 Niet-tekstuele content.

De kaart staat in een iframe. Dan heeft het iframe een toegankelijke naam nodig. Meestal geef je die met het `title`-attribuut: `<iframe title="Kaart met de vestigingen in Utrecht">`. Zonder naam weet de bezoeker niet wat er in het frame staat. Dit valt onder succescriterium 4.1.2 Naam, rol, waarde.

Wij rekenen die naam tot de pagina rond de kaart, net als de legenda. Hij hoort er dus ook bij een kaart die onder de uitzondering valt.

## Wat lastig is

Kleur. Een themakaart bestaat uit kleur. Hoe meer categorieën, hoe moeilijker het wordt om voor elke kleur 3:1 te halen. Arcering, een cijfer of een label in het vlak werkt wel, maar dat vraagt een ander ontwerp van de kaart. Bij een kaart in een PDF betekent het terug naar het bronbestand.

Neem de kaart met kavels. Zijn de kavels groot genoeg, zet dan in elke kavel de status als tekst, zoals "Beschikbaar". Is daar geen ruimte voor, gebruik dan een symbool per status. De kleur is dan niet meer de enige manier om de status te zien, en dan is succescriterium 1.4.1 Gebruik van kleur geen probleem meer. Met tekst in de kavel heb je de legenda niet meer nodig. Met symbolen wel: daar staat in wat elk symbool betekent. Let op het contrast tegen de kleur van de kavel: 4,5:1 voor tekst, 3:1 voor een symbool.

Een wisselende achtergrond. In een app voor meldingen stond een eigen locatie-icoon op de kaart. Op sommige plekken was het contrast 1,4:1, op andere plekken was het goed. Een rand om het icoon lost dat op.

Punten kiezen met het toetsenbord. Op de kaart met kavels kon je met de pijltoetsen over de kaart bewegen. Een kavel kiezen en de gegevens openen lukte niet, met geen enkele toets. Maak je elk punt wel bereikbaar, dan krijg je een ander probleem. Op een kaart die we in januari onderzochten, moest je meer dan 300 keer op Tab drukken voordat de focus in de kolom naast de kaart kwam. Een lijst naast de kaart werkt hier vaak beter.

Tekst op de kaart. Op een kaart met meetpunten stonden plaatsnamen in grijs (#B4B4B4) op lichtgrijs (#F3F3F3): 1,9:1. Bij de hercontrole in oktober was het grijs iets donkerder. Het contrast kwam op 2,1:1. Voor deze tekst is de ondergrens 4,5:1.

## Welk alternatief past bij jouw kaart?

Een alternatief werkt als iemand er hetzelfde mee kan als met de kaart. Welk alternatief past, hangt af van wat er op de kaart staat. DigiToegankelijk geeft vier mogelijkheden. Bij de meeste zet ik een voorbeeld uit onze audits.

De kaart toont één adres of een route. Zet het adres en de routebeschrijving als tekst onder de kaart. Bij een kaart op een contactpagina is dat genoeg. Google Maps doet dit bij een route: naast de kaart staat in een zijbalk de route stap voor stap uitgeschreven.

De kaart toont een aantal punten. Zet ze in een lijst. Zijn het er veel, laat de bezoeker dan filteren en sorteren. Bij de kaart met kavels adviseerden we een link "Bekijk kavels als lijst", met per kavel de naam, de status en de grootte.

De kaart toont gegevens rond een plek. Geef een veld waarin de bezoeker een adres of plaats invult, en toon de resultaten voor dat gebied als lijst. In de app voor meldingen stond onder de kaart al een veld om een adres te kiezen. Daar adviseerden we om de kaart voor de schermlezer te verbergen. Het adresveld deed het werk.

De kaart is eenvoudig. Bouw hem dan op een lijst in tekst, en maak er met CSS of een script een kaart van. Staat alle informatie in die tekst, dan heb je geen apart alternatief nodig.

En bij een kaart die alleen iets laat zien, zoals een historische kaart of een plaatje van een gebied: beschrijf in een korte tekst wat erop staat. DigiToegankelijk noemt het onderwerp, het gebied, de maker en het jaar.

## Welk alternatief niet werkt

Alleen een naam. Een tekstalternatief dat alleen uit "Kaart" bestaat is onvoldoende, omdat het niet beschrijft waar de kaart over gaat.

Een alternatief dat zelf niet toegankelijk is. Als je naast een kaart met bedrijven een tabel plaatst met deze bedrijven, moet de tabel toegankelijk zijn.

Een toelichting die naar kleur verwijst. Verwijs niet naar kleur, vorm of locatie in het tekstalternatief omdat niet alle mensen deze kunnen zien.

## Waar je begint

Pak het toetsenbord en probeer door de kaart te navigeren. Lukt dat niet, zoek dan op de pagina naar dezelfde gegevens in tekst. Vind je ze niet, dan is dat je eerste bevinding.

## P.S. WCAG 3

De derde spreker bij dit event was Hidde de Vries van Logius. Hij vertelde over WCAG 3 en de plannen voor deze versie van de standaard.
