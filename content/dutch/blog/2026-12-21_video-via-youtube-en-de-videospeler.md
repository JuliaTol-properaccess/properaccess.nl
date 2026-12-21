---
title: "Video via YouTube: wat meetelt en wat de speler moet kunnen"
meta_title: "YouTube-video op je website en WCAG | Proper Access"
date: 2026-12-21
slug: "video-via-youtube-en-de-videospeler"
categories:
  - "afbeeldingen-en-media"
doelgroepen:
  - "webredactie"
  - "manager"
tags:
  - "video"
  - "youtube"
  - "videospeler"
  - "wcag"
description: "Telt een video die alleen op YouTube staat mee voor de toegankelijkheid van je website? En is de YouTube-speler zelf toegankelijk? Wat wij vonden toen we de speler onderzochten, en wat je kunt doen."
keywords:
  - YouTube toegankelijkheid
  - YouTube video WCAG
  - toegankelijke videospeler
  - video insluiten toegankelijk
---

Dit is deel 5 van onze serie over toegankelijke video. Het overzicht staat in [Toegankelijke video: wat WCAG vraagt en hoe een auditor kijkt](/blog/toegankelijke-video-wat-wcag-vraagt/).

Een klant zet video's op de eigen website en tv-commercials alleen op YouTube. De vraag: gelden de eisen voor allebei? En als een video op beide plekken staat, moet hij dan twee keer toegankelijk gemaakt worden?

## Wat meetelt bij de audit van je website

- **Een video op je website telt mee**, ook als hij via YouTube in de pagina staat. De bezoeker bekijkt hem op jouw website, dus daar moet hij aan WCAG voldoen.
- **Een video die alleen op YouTube staat**, hoort niet bij je website. Die valt buiten de audit van je website.
- **Staat een video op beide plekken, maak dan één toegankelijke versie en gebruik die overal.** Upload de ondertitels als apart bestand bij de video op YouTube. Sluit je diezelfde video in op je website, dan zijn de ondertitels op beide plekken te zien.

Voor audiodescriptie werkt het net zo. Zit de beschrijving in de voice-over, dan heeft elke kopie van de video hem. Hoe dat werkt, staat in [Audiodescriptie: wanneer je het nodig hebt en wanneer niet](/blog/audiodescriptie-wanneer-nodig/).

## De video en de speler zijn twee dingen

Een video kan volledig toegankelijk zijn: goede ondertitels, alles wat in beeld staat ook in de audio. Dan kan de speler eromheen nog steeds problemen geven. Iemand die met het toetsenbord werkt moet de video kunnen starten, pauzeren, de ondertiteling aanzetten en het volume regelen. Een schermlezer moet elke knop bij naam voorlezen.

Sluit je een video van YouTube in, dan staat de YouTube-speler op je pagina. Die speler bouw je niet zelf, en je kunt hem niet aanpassen. In een audit van je website toetsen we hem wel, want hij staat op jouw pagina.

## Wat wij vonden in de YouTube-speler en de Vimeo-speler

Een audiospeler met fouten keurden we al af. De YouTube-speler en de Vimeo-speler keurden we niet af. Zolang niemand hun problemen meldt, blijven die bestaan. In juni 2026 stelde ik daarom aan andere auditbureaus voor om deze spelers ook af te keuren. Dat deed ik in [een discussie over het afkeuren van de YouTube- en Vimeo-speler](https://github.com/WCAG-Audit-Discussions/NL-BE/issues/90) op GitHub, waar Nederlandse en Belgische auditors bespreken hoe ze WCAG uitleggen. Een auditor van een ander bureau was het ermee eens: wie kiest voor een speler van een ander, draagt zelf de gevolgen van die keuze.

We besteedden ongeveer twee uur aan de YouTube-speler. De lijst hieronder is dus niet volledig. In de YouTube-speler vonden we deze problemen:

| Probleem | Succescriterium |
| --- | --- |
| De eigen focusindicator, een blauwe rand (#1D78AC), heeft te weinig contrast. | 1.4.11 Contrast van niet-tekstuele content |
| De melding "Link gekopieerd naar klembord" wordt niet voorgelezen. | 4.1.3 Statusberichten |
| De pauzeknop blijft "Pauze sneltoets k" heten, ook als hij de video weer afspeelt. | 2.4.6 Koppen en labels, 1.1.1 Niet-tekstuele content |
| De tekst "Ondertiteling" in het submenu is niet als kop gemarkeerd. | 1.3.1 Info en relaties |
| Na het sluiten van een submenu springt de focus naar de eerste menu-optie in plaats van terug naar waar je was. | 2.4.3 Focusvolgorde |
| Op de eigen snelheidsslider kom je met het toetsenbord niet meer weg. | 2.1.2 Geen toetsenbordval |
| Diezelfde slider, onder "Aangepast", heeft geen naam voor een schermlezer. | 4.1.2 Naam, rol, waarde |
| Het menu dat bij 400% zoom als dialoogvenster opent, heeft geen naam. | 4.1.2 Naam, rol, waarde |
| Bij 400% zoom zijn de volumeknop, de volumeslider, de ondertitelingsknop en de instellingenknop niet meer zichtbaar. | 1.4.10 Reflow |
| Het menu onder de rechtermuisknop is niet met het toetsenbord te openen of te bedienen. | 2.1.1 Toetsenbord |

In de Vimeo-speler vonden we deze problemen:

| Probleem | Succescriterium |
| --- | --- |
| Het menu onder de rechtermuisknop is niet met het toetsenbord te bedienen. | 2.1.1 Toetsenbord |
| De definitielijst (`dl`) bevat andere elementen dan `dt` en `dd`. | 1.3.1 Info en relaties |
| Verschijnt bij 400% zoom een paneel, dan gaat de focus naar de pagina in plaats van naar het paneel. | 2.4.3 Focusvolgorde |
| De melding "Debug-info gekopieerd" wordt niet voorgelezen. | 4.1.3 Statusberichten |

Een onderzoek is een momentopname. De speler kan sindsdien veranderd zijn: een probleem uit deze lijst kan opgelost zijn, en er kan een nieuw probleem bij zijn gekomen.

## Wat je kunt doen

Voor een video die alleen op YouTube staat, kun je de speler niet veranderen. Maak de video zelf zo toegankelijk mogelijk: ondertitels die je bij de video op YouTube uploadt, en de beschrijving van het beeld in de voice-over.

Voor een video op je website heb je meer keus:

- **Kies een speler die getoetst is.** Voor Blue Billywig onderzochten we negen veelgebruikte videospelers. Bij drie daarvan vonden we binnen de testtijd geen bevindingen. Lees de resultaten in [Blue Billywig: negen videospelers naast elkaar](/blog/case-bluebillywig-quickscan-9-videospelers/).
- **Kijk wat je CMS toelaat.** Sommige systemen laten alleen een link naar YouTube toe. Dan hangt de keuze voor een andere speler af van je leverancier. Neem die vraag mee als je het CMS of de contentmodellen aanpast.
- **Noem het in je toegankelijkheidsverklaring** als je voorlopig de YouTube-speler houdt. Overheidsorganisaties beschrijven daar welke problemen er zijn en wat ze eraan doen.

"De speler is van een andere partij" is geen reden waarom een video buiten de toetsing valt. De keuze welke speler op je pagina staat, maak je zelf.

## Hulp bij je video's

Wil je dat we de video's op je website onderzoeken, of wil je een animatiebureau een kader meegeven voor de volgende opdracht? [Neem contact met ons op](/contact/).
