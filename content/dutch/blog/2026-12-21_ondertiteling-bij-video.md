---
title: "Ondertiteling bij video: wat erin moet en wat er misgaat"
meta_title: "Ondertiteling bij video volgens WCAG | Proper Access"
date: 2026-12-21
slug: "ondertiteling-bij-video"
categories:
  - "afbeeldingen-en-media"
doelgroepen:
  - "webredactie"
tags:
  - "video"
  - "ondertiteling"
  - "1-2-2"
  - "1-2-4"
description: "Ondertiteling voor doven en slechthorenden is meer dan de gesproken tekst. Wat WCAG vraagt, waarom automatische ondertiteling vaak wordt afgekeurd, en hoe je ondertitels aanlevert."
keywords:
  - ondertiteling video WCAG
  - ondertitels doven en slechthorenden
  - automatische ondertiteling YouTube
  - WCAG 1.2.2
---

Dit is deel 2 van onze serie over toegankelijke video. Het overzicht staat in [Toegankelijke video: wat WCAG vraagt en hoe een auditor kijkt](/blog/toegankelijke-video-wat-wcag-vraagt/).

Ondertiteling is het probleem dat we in audits het vaakst tegenkomen bij video. Het is ook het probleem dat je het snelst oplost. Voor iemand die doof of slechthorend is, is ondertiteling de enige manier om te volgen wat er gezegd wordt.

## Wat WCAG vraagt

Succescriterium 1.2.2 staat op niveau A. In de officiële Nederlandse vertaling:

> Er worden ondertitels voor doven en slechthorenden geleverd voor alle vooraf opgenomen audiocontent in gesynchroniseerde media, behalve als het mediabestand een media-alternatief voor tekst is en duidelijk als zodanig is gelabeld.

"Gesynchroniseerde media" is een video met beeld en geluid. Voor een livestream geldt 1.2.4 op niveau AA, met dezelfde eis maar dan live.

## Ondertitels voor doven en slechthorenden

In het Engels zijn er twee woorden: captions en subtitles. Subtitles zijn voor iemand die de taal niet verstaat, zoals Nederlandse ondertiteling bij een Engelse film. Captions zijn voor iemand die het geluid niet hoort. WCAG vraagt om captions.

Het verschil zit in de geluiden. Het W3C beschrijft ondertitels als een tekstalternatief voor "both speech and non-speech audio information needed to understand the media content". Dus ook:

- wie er aan het woord is, als je dat niet uit het beeld haalt;
- geluiden die iets betekenen, zoals [deurbel], [applaus] of [telefoon gaat];
- muziek, als die de betekenis van de scène verandert.

Een video waarin iemand schrikt van een knal, moet die knal in de ondertiteling hebben. Anders snapt de kijker niet waarom de persoon in beeld schrikt.

Muziek die alleen sfeer geeft, keuren wij niet af als hij ontbreekt. We raden wel aan om [muziek] of [spannende muziek] te vermelden.

## Dezelfde taal als de gesproken tekst

De ondertiteling staat in de taal die gesproken wordt. Een Nederlandse video krijgt Nederlandse ondertitels. Zegt iemand een paar woorden Engels, dan mogen die in het Nederlands. Wordt er een heel stuk Engels gesproken, dan moet dat ook in het Engels ondertiteld zijn.

## Automatische ondertiteling

YouTube maakt zelf ondertitels. In de speler staat er dan "automatisch gegenereerd" bij. Die keuren we in een audit vaak af, omdat er andere woorden staan dan er gezegd worden. Bij een vaktekst, een eigennaam of iemand met een accent gaat het al snel mis.

Het uitgangspunt in onze toetsing: de tekst moet kloppen, zodat je kunt volgen wat er gezegd wordt. Een ontbrekende komma of een ontbrekende sprekersnaam keuren we niet af, zolang de betekenis niet verandert. Een verkeerd woord dat de betekenis wel verandert, keuren we af.

Automatische ondertiteling is een goed begin. Download het bestand, lees het na terwijl de video speelt, verbeter de fouten en upload het weer. In ons artikel [Video transcript: goed resultaat met een gratis tool](/blog/video-transcript-de-makkelijkste-manier/) staat een tool die Nederlandse tekst goed omzet.

## Ondertitels in beeld of aan te zetten in de speler

Er zijn twee manieren:

- **Open ondertiteling** zit in het beeld gemonteerd. Je kunt hem niet uitzetten. Op sociale media werkt dat goed, want daar speelt een video vaak zonder geluid af.
- **Closed captions** staan in een apart ondertitelbestand, meestal `.srt` of `.vtt`. Dat bestand upload je bij de video in de speler. De kijker ziet het bestand niet en zet de ondertitels aan of uit met een knop in de speler.

Allebei voldoen ze aan 1.2.2. Ons advies is closed captions. De kijker kan de ondertitels dan aan- en uitzetten, en in veel spelers ook groter maken of een andere kleur en achtergrond kiezen. Dat werkt alleen als de knop voor ondertiteling met het toetsenbord te bedienen is en een schermlezer hem voorleest. Voor jou is het ook makkelijker: een fout verbeter je in het ondertitelbestand zonder de video opnieuw te exporteren, en hetzelfde bestand upload je op elke plek waar je de video plaatst.

Bied je de video ook als download aan, kies dan voor die download een versie met ondertitels in beeld. Een los `.srt`-bestand moet de kijker zelf in een mediaspeler laden, en dat weet niet iedereen.

## Gelijk met het beeld

De ondertitel verschijnt op het moment dat de woorden klinken. Loopt de tekst twee seconden voor of achter, dan zie je de verkeerde persoon praten. Kijk bij een geüpload bestand of de tijden nog kloppen nadat de video is ingekort.

## Wanneer ondertiteling niet nodig is

WCAG kent één uitzondering: de video is een media-alternatief voor tekst die al op de pagina staat, en dat staat er duidelijk bij. Een voorbeeld is een video in gebarentaal of een uitlegvideo die precies de tekst eronder voorleest. De tekst op de pagina moet dan alle informatie uit de video bevatten, en bij de video staat dat het een alternatief is.

Gebarentaal is geen vervanging voor ondertiteling. Een video met een tolk in beeld heeft voor 1.2.2 nog steeds ondertitels nodig. Gebarentaal zelf staat in WCAG op niveau AAA.

## Live ondertiteling

Voor een livestream of een webinar vraagt 1.2.4 live ondertiteling. Een overheidsorganisatie hoeft dat niet te doen: het Besluit digitale toegankelijkheid overheid zondert live video uit. Blijft de opname daarna online, dan heeft die opname wel gewone ondertiteling nodig.

## Zo controleer je het zelf

1. Zet de ondertiteling aan en het geluid uit.
2. Kijk de video helemaal af.
3. Snap je alles wat er gebeurt? Weet je wie er praat en waarom iemand reageert?
4. Zet het geluid weer aan en kijk een stuk opnieuw. Klopt de tekst met wat er gezegd wordt?

Het volgende deel gaat over de andere kant: wat iemand mist die het beeld niet ziet. Lees verder in [Audiodescriptie: wanneer je het nodig hebt en wanneer niet](/blog/audiodescriptie-wanneer-nodig/).
