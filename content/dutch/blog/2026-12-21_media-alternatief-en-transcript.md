---
title: "Media-alternatief en transcript: wat ze oplossen en wat niet"
meta_title: "Media-alternatief en transcript bij video | Proper Access"
date: 2026-12-21
slug: "media-alternatief-en-transcript"
categories:
  - "afbeeldingen-en-media"
doelgroepen:
  - "webredactie"
tags:
  - "video"
  - "transcript"
  - "media-alternatief"
  - "1-2-1"
  - "1-2-3"
description: "Een transcript bij een video helpt veel mensen, maar voldoet op niveau AA niet in plaats van audiodescriptie. Wanneer een media-alternatief wel genoeg is, wat erin moet, en het verschil met een media-alternatief voor tekst."
keywords:
  - media-alternatief
  - transcript video
  - WCAG 1.2.3
  - WCAG 1.2.1
  - video zonder geluid
---

Dit is deel 4 van onze serie over toegankelijke video. Het overzicht staat in [Toegankelijke video: wat WCAG vraagt en hoe een auditor kijkt](/blog/toegankelijke-video-wat-wcag-vraagt/).

WCAG gebruikt twee begrippen die op elkaar lijken: "media-alternatief" en "media-alternatief voor tekst". Ze betekenen bijna het omgekeerde. Het eerste is een tekst die een video vervangt. Het tweede is een video die een tekst vervangt.

## Een media-alternatief: tekst in plaats van video

Een media-alternatief is een uitgeschreven versie van alles wat er in een video gebeurt. Het W3C omschrijft het als "a running description of all that is going on in the synchronized media content". Er moet in staan:

- alle gesproken tekst;
- alle belangrijke visuele informatie, zoals tekst in beeld, handelingen en wat mensen in beeld doen;
- geluiden die iets betekenen, zoals gelach of een stem buiten beeld;
- alles in dezelfde volgorde als in de video.

Een transcript van alleen de gesproken tekst is dus geen media-alternatief. Het wordt er een als je de beschrijving van het beeld erbij zet.

Zet het alternatief zichtbaar op de pagina, of link ernaar direct bij de video. Een transcript dat met CSS verborgen is voor wie kijkt, helpt een schermlezer, maar niet iemand die de tekst wil lezen omdat de video te snel gaat.

## Op niveau A voldoet het, op niveau AA niet

Succescriterium 1.2.3 op niveau A laat je kiezen: audiodescriptie of een media-alternatief. Succescriterium 1.2.5 op niveau AA vraagt audiodescriptie. Daar is een media-alternatief niet genoeg.

Overheden en bedrijven onder de European Accessibility Act moeten voldoen aan niveau AA. Staat er informatie in beeld die je niet hoort, dan heb je dus een audiodescriptie nodig. Een transcript eronder lost 1.2.3 op, en 1.2.5 niet.

Zet een organisatie een nette uitgeschreven tekst onder elke video en verder niets, dan keuren we elke video met tekst in beeld af op 1.2.5.

Een transcript is wel nuttig naast de audiodescriptie. Voor iemand die doofblind is en braille leest, is tekst de enige vorm die werkt. Iemand die een video niet kan bijhouden, leest het in eigen tempo. Hoe je er snel een maakt, staat in [Video transcript: goed resultaat met een gratis tool](/blog/video-transcript-de-makkelijkste-manier/).

## Video zonder geluid

Een video zonder geluid valt onder 1.2.1 Louter-geluid en louter-videobeeld. Hier is een tekst wel genoeg, ook op niveau AA. De norm vraagt "een alternatief voor op tijd gebaseerde media of een geluidsspoor" dat dezelfde informatie geeft. Je kiest dus tussen een uitgeschreven beschrijving en een gesproken beschrijving.

Let op het verschil met een video met alleen muziek. Daar zit wel geluid in, dus die valt onder 1.2.3 en 1.2.5. Een animatie met muziek en tekst in beeld heeft dus een audiodescriptie nodig, of een voice-over die de tekst uitspreekt.

Een decoratieve video, zoals een achtergrondfilmpje in een banner, heeft geen alternatief nodig. Wij raden aan om zo'n video te verbergen voor een schermlezer met `aria-hidden="true"`. Een pauzeknop blijft wel verplicht, zie het [overzichtsartikel](/blog/toegankelijke-video-wat-wcag-vraagt/).

## Geluid zonder beeld

Een los geluidsbestand, zoals een podcast of een opgenomen interview, heeft een uitgeschreven tekst nodig met dezelfde informatie. Dat valt ook onder 1.2.1. Geluiden die iets betekenen komen in de tekst, net als bij ondertiteling.

Is het geluid een voorleesversie van de tekst op de pagina, zoals een voorleesknop, dan is er geen extra tekst nodig, als er bij het geluid staat dat het de tekst van de pagina voorleest. De tekst staat er al.

## Een media-alternatief voor tekst: video in plaats van tekst

Het tweede begrip werkt andersom. Een media-alternatief voor tekst is een video of geluidsbestand dat niets toevoegt aan een tekst die al op de pagina staat. De definitie: "media that presents no more information than is already presented in text". Een video in gebarentaal bij een artikel is een voorbeeld, of een video waarin iemand de tekst van de pagina voorleest.

Voor zo'n video gelden 1.2.1, 1.2.2 en 1.2.3 niet. Daar zijn twee voorwaarden voor:

1. De tekst op de pagina bevat alle informatie uit de video. Zegt de video één ding meer, dan geldt de uitzondering niet.
2. Bij de video staat dat het een alternatief is voor de tekst. Bijvoorbeeld: "In deze video lees ik de tekst hierboven voor."

Ontbreekt een van de twee, dan toetsen we de video als een gewone video.

Succescriterium 1.2.5 kent deze uitzondering niet. Staat er in beeld iets wat je niet hoort, dan is op niveau AA nog steeds audiodescriptie nodig.

In het volgende en laatste deel gaat het over de plek waar je video staat. Lees verder in [Video via YouTube: wat meetelt en wat de speler moet kunnen](/blog/video-via-youtube-en-de-videospeler/).
