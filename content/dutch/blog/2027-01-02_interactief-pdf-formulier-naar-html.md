---
title: "Een invulbaar PDF-formulier omzetten naar HTML"
date: 2027-01-02
slug: "interactief-pdf-formulier-naar-html"
categories:
  - "pdf"
tags:
  - "pdf"
  - "formulieren"
  - "html"
description: "Een webformulier is beter toegankelijk dan een invulbare PDF. Omzetten alleen levert geen werkend formulier op, maar je PDF is wel een goede bron voor je developer."
---

Een aanvraag voor een subsidie, een melding van een evenement, een machtiging: zo'n formulier staat op een website vaak als invulbare PDF. Iemand downloadt het bestand, vult het in, slaat het op en mailt het terug. Met een schermlezer, op een telefoon of met vergrote tekst is dat vaak moeilijk. Soms lukt het niet.

Het beste alternatief is een formulier op je website. De vraag die we dan krijgen: kun je een invulbare PDF niet gewoon omzetten naar HTML? Voor gewone documenten kan dat goed. Bij een formulier krijg je zo wel de inhoud, maar geen werkend formulier.

## Waarom HTML beter werkt dan PDF

In een PDF heeft elke pagina een vaste breedte en hoogte, en staat de tekst op een vaste plek. In HTML past de tekst zich aan aan het scherm en aan de lezer. Daar komen de meeste voordelen vandaan.

**De tekst past op elk scherm.** Op een telefoon loopt een HTML-pagina door naar beneden. Een PDF-pagina moet je daar verkleinen tot de tekst te klein is, of vergroten en per regel heen en weer schuiven. Vergroot een slechtziende lezer de tekst tot 200% of meer, dan lopen de regels in HTML opnieuw af. In een PDF wordt de pagina groter en valt een deel buiten beeld.

**Lezers kiezen zelf hoe de tekst eruitziet.** Een browser neemt instellingen over, zoals een groter standaardlettertype, een donkere weergave of de hoge contrastmodus van Windows. Met een extensie of eigen stijlregels past iemand ook het lettertype, de regelafstand en de afstand tussen woorden aan. Iemand met dyslexie kiest zo een lettertype dat beter leest. Een PDF houdt zijn eigen lettertype, kleuren en regelafstand.

**Schermlezers werken er beter mee.** HTML is het formaat waarvoor schermlezers het meest gebouwd zijn. Een PDF leest alleen goed voor als de tags kloppen en de PDF-lezer ze doorgeeft aan de schermlezer. Dat hangt af van de combinatie van programma's. De PDF-lezer in een browser slaat de tags vaak voor een deel over.

**Koppen, lijsten en tabellen zitten in de code.** In HTML zijn een kop, een lijst en een tabel onderdelen van de pagina zelf. In een PDF staat die structuur apart van de tekst, in een laag met tags. Bij veel PDF's ontbreekt die laag, of hij klopt niet met wat je op het scherm ziet.

**Je hebt geen apart programma nodig.** Een HTML-pagina opent in elke browser, op elk apparaat, en de vertaalfunctie van de browser werkt erop. Bij een PDF hangt het van de PDF-lezer af wat er werkt: de ene toont de bladwijzers, de andere niet.

**Eén versie, op één adres.** Verbeter je een HTML-pagina, dan ziet iedereen meteen de nieuwe versie. Een PDF wordt gedownload, doorgestuurd en bewaard. Oude versies blijven in omloop, ook als je de fout allang hebt hersteld.

**Je webredactie kan het onderhouden.** Een webredacteur weet hoe je in het beheersysteem van de website een kop, een lijst of een alternatieve tekst maakt. Tags in een PDF herstellen vraagt een apart programma en kennis die maar weinig mensen hebben.

**De pagina hoort bij je website.** Een zoekmachine stuurt bezoekers naar een pagina met je menu, je zoekfunctie en je huisstijl. Een PDF opent los van je site, zonder menu en zonder links naar de rest van je informatie.

Voor een rapport, een brochure of een beleidsstuk is omzetten naar HTML daarom de beste route. Bij een formulier komt er meer bij kijken.

## Wat een goed formulier op je website nodig heeft

Een formulier is meer dan tekst met vakjes. Iemand vult het in, verstuurt het, en aan de andere kant komt het ergens aan. Bij een invulbare PDF gebeurt dat buiten het bestand: iemand slaat de ingevulde PDF op en mailt hem, of print hem en stuurt hem op. Een formulier op een website moet dat zelf regelen.

### Een programma dat de gegevens ontvangt

Een HTML-formulier stuurt de ingevulde gegevens naar een adres op een server. Op die server draait een programma dat de gegevens ontvangt, nakijkt en doorgeeft. Zonder dat programma doet de knop "Verzenden" niets.

### Een plek waar de gegevens heen gaan

Wat gebeurt er met een ingevuld formulier? Komt het in je zaaksysteem, in een mailbox, in een database? Wie leest het, en wie handelt het af? Dat hangt af van je eigen processen en systemen.

### Bescherming van persoonsgegevens

In een formulier staan vaak een naam, een adres, een burgerservicenummer of gegevens over iemands gezondheid. Dan geldt de Algemene verordening gegevensbescherming (AVG). Je moet vastleggen waarom je de gegevens vraagt, hoe lang je ze bewaart en wie erbij kan. De verbinding moet beveiligd zijn, en de opslag ook. Je functionaris voor gegevensbescherming kijkt daarnaar mee.

### Een formulier dat reageert

Een toegankelijk webformulier zegt wat er fout ging en hoe je het herstelt. Het markeert verplichte velden. Het laat de browser bekende gegevens invullen, zoals je naam en e-mailadres. Bij een aanvraag met juridische of financiële gevolgen kun je je antwoorden nakijken voordat je verstuurt. Dat zijn eisen uit de WCAG, onder meer 3.3.1 Foutidentificatie, 3.3.3 Foutsuggestie, 3.3.4 Foutpreventie en 1.3.5 Identificeer het doel van de input. Voor al die reacties is code nodig, en regels die de maker van het formulier bepaalt: welk veld verplicht is, welke datum geldig is, welk postcodeformaat klopt.

Sommige PDF-formulieren rekenen zelf, of tonen een veld pas na een bepaalde keuze. Dat doet een script in de PDF, en dat moet in het webformulier opnieuw gebouwd worden.

### Een bevestiging na het versturen

Wie een formulier verstuurt, wil weten dat het is aangekomen. Dat vraagt een bevestiging op het scherm of per mail. Moet iemand tekenen, dan werkt een handtekeningveld uit een PDF online niet op dezelfde manier. Je organisatie kiest dan hoe iemand zich online bekendmaakt.

### Samen is dat een webdienst

Een programma op een server, opslag, beveiliging, afspraken over privacy, foutmeldingen en bevestigingen: dat bouwt een developer, samen met je IT-afdeling en je privacyfunctionaris. Heeft je organisatie al een formulierenbouwer of een leverancier daarvoor, dan hoort het werkende formulier daar thuis.

Een omzetting van PDF naar HTML levert een bestand op, zonder server die iets ontvangt. Welk programma je er ook voor gebruikt, er komt geen werkend formulier uit. Het toegankelijk maken van een document en het bouwen van een webdienst zijn twee verschillende klussen.

## Wat je met je bestaande PDF-formulieren kunt doen

Je hebt twee routes. Ze sluiten elkaar niet uit.

**Het formulier blijft een PDF.** Dan maak je de PDF zelf toegankelijk. Elk invulveld hoort in de structuur van de PDF te staan, op de plek waar het in de tekst hoort. De tabvolgorde volgt die structuur, en elk veld heeft een naam die een schermlezer voorleest. Wat er verder bij een invulveld in een PDF hoort, lees je in [Formulieren in een toegankelijke PDF](/blog/formulieren-in-een-pdf/).

**Het formulier gaat naar je website.** Bij het overzetten gaat veel tijd naar de inhoud. Iemand moet de toelichting overtypen, de koppen en de volgorde bepalen, elk veld vinden en benoemen, en nagaan welke keuzes er bij een keuzerondje horen. Bij een oud formulier weet vaak niemand meer precies wat erin staat. Dat deel kun je uit de PDF halen, en dan begint je developer met de inhoud al op orde.

## Hoe onze PDF-tool hierbij helpt

We hebben een PDF-tool gebouwd die PDF's omzet naar HTML. Die HTML verbeter je in een editor in de browser. Daarna download je hem als HTML, of exporteer je een toegankelijke PDF in de oorspronkelijke opmaak. Voor beide routes hierboven kun je die tool gebruiken.

Van de 694 PDF's in onze testverzameling hebben er 26 een zichtbaar invulveld. Zo'n PDF verwerkt de tool als volgt.

**De PDF in de oorspronkelijke opmaak.** Elk zichtbaar veld komt in de structuur te staan, de tabvolgorde volgt die structuur, en elk veld krijgt een naam. De editor stelt die naam voor. Hij haalt hem uit de naam die al in het veld staat, uit het label naast of boven het veld, of uit de kopcellen als het veld in een tabel staat. Jij kijkt de naam na en past hem aan waar nodig. Een veld zonder bruikbare naam staat bij "nog te doen", met WCAG-succescriterium 4.1.2 Naam, rol, waarde. De velden blijven in het bestand staan, dus het formulier blijft een invulbare PDF.

**De HTML als bron voor je developer.** In de HTML staat de tekst van het formulier met koppen, lijsten en tabellen in de goede volgorde. Elk veld staat op zijn plek als een regel tekst, met de naam die je hebt nagekeken en de soort veld: invulveld, selectievakje, keuzerondjes, keuzelijst, knop of handtekeningveld. Bijvoorbeeld: "Voorletters: invulveld, leeg". Boven het eerste veld staat: "Je vult dit formulier in de PDF met de oorspronkelijke opmaak in." Invullen kan in de HTML niet.

Die HTML geef je aan je developer of aan de leverancier van je formulierenbouwer. Wat die er zelf bij moet doen:

- van elk veld een echt invulveld maken in de code, met een label;
- de keuzes bij keuzerondjes en keuzelijsten toevoegen: de HTML toont alleen wat er gekozen is;
- bepalen welke velden verplicht zijn en welke invoer geldig is, met de foutmeldingen erbij;
- de rekenregels en de velden die pas na een keuze verschijnen opnieuw bouwen, want scripts uit de PDF neemt de tool niet over;
- het versturen, opslaan en bevestigen regelen, met je IT-afdeling en je privacyfunctionaris.

Niemand in je team hoeft de formulieren dan over te typen.

## Een voorbeeld om te downloaden

We hebben een voorbeeldformulier gemaakt: een aanvraag voor een parkeervergunning van een verzonnen gemeente. Het formulier is gemaakt in LibreOffice Writer en opgeslagen als PDF met invulvelden. Daarna hebben we het door de PDF-tool gehaald en in de editor de namen van de velden nagekeken. De tool nam de technische namen uit het bestand over, zoals "email" en "soort". Die hebben we veranderd in "E-mailadres" en "Voor wie is de vergunning?".

[Download het voorbeeld (zip, 73 kB)](/downloads/voorbeeld-pdf-formulier.zip). Daarin zitten drie mappen:

- PDF_Origineel: het formulier zoals het uit LibreOffice kwam;
- PDF_Toegankelijk/pdf: de toegankelijke PDF in de oorspronkelijke opmaak, met de invulvelden;
- PDF_Toegankelijk/html: de HTML-pagina.

In de HTML zie je elk label twee keer. Eerst als tekst uit de PDF, zoals "Voorletters:", en daarna in de regel van het veld: "Voorletters: invulveld, leeg". Onder de keuzerondjes staan de keuzes, omdat ze in deze PDF als gewone tekst staan.

Wil je zien wat de tool van jouw formulier maakt? Upload het in [de PDF-tool](https://pdf.properaccess.nl/).
