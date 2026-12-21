---
title: "Toegankelijke video: wat WCAG vraagt en hoe een auditor kijkt"
meta_title: "Toegankelijke video volgens WCAG | Proper Access"
date: 2026-12-21
slug: "toegankelijke-video-wat-wcag-vraagt"
categories:
  - "afbeeldingen-en-media"
doelgroepen:
  - "webredactie"
  - "manager"
tags:
  - "video"
  - "ondertiteling"
  - "audiodescriptie"
  - "media-alternatief"
  - "wcag"
description: "Welke WCAG-eisen gelden voor een video op je website? Ondertiteling, audiodescriptie, een media-alternatief, geluid dat vanzelf start, flitsen en de videospeler. Met de vragen die klanten ons stellen."
keywords:
  - toegankelijke video
  - video WCAG
  - ondertiteling audiodescriptie WCAG
  - video toegankelijk maken
---

In één week kregen we van twee klanten een vraag over video. De ene klant zet tv-commercials op YouTube en wilde weten of die meetellen. De andere laat korte animaties maken en vroeg wanneer audiodescriptie verplicht is, want tussen de zinnen van de voice-over is geen seconde ruimte over.

Allebei goede vragen, en allebei vragen waar een tabel met succescriteria geen antwoord op geeft. Daarom deze serie van vijf artikelen. Dit eerste artikel geeft het overzicht. De andere vier gaan dieper in op één onderwerp:

- [Ondertiteling bij video: wat erin moet en wat er misgaat](/blog/ondertiteling-bij-video/)
- [Audiodescriptie: wanneer je het nodig hebt en wanneer niet](/blog/audiodescriptie-wanneer-nodig/)
- [Media-alternatief en transcript: wat ze oplossen en wat niet](/blog/media-alternatief-en-transcript/)
- [Video via YouTube: wat meetelt en wat de speler moet kunnen](/blog/video-via-youtube-en-de-videospeler/)

## Welke eisen gelden voor een video

Een video op een website valt onder WCAG. Voor overheden en voor bedrijven onder de European Accessibility Act geldt WCAG 2.1 op niveau A en AA. Wij toetsen aan WCAG 2.2, maar voor de criteria hieronder zijn die twee versies gelijk: ze bestaan al sinds WCAG 2.0. Voor de speler zijn er in 2.2 wel criteria bijgekomen.

| Succescriterium | Niveau | Waar het over gaat |
| --- | --- | --- |
| 1.2.1 Louter-geluid en louter-videobeeld | A | Een video zonder geluid of een geluidsbestand zonder beeld heeft een alternatief nodig. |
| 1.2.2 Ondertitels (vooraf opgenomen) | A | Gesproken tekst en belangrijke geluiden staan in de ondertiteling. |
| 1.2.3 Audiodescriptie of media-alternatief | A | Wat alleen in beeld te zien is, krijgt een audiodescriptie of een uitgeschreven alternatief. |
| 1.2.4 Ondertitels (live) | AA | Een livestream met gesproken tekst heeft live ondertiteling. |
| 1.2.5 Audiodescriptie (vooraf opgenomen) | AA | Wat alleen in beeld te zien is, krijgt een audiodescriptie. Een uitgeschreven tekst is op dit niveau niet genoeg. |
| 1.4.2 Geluidsbediening | A | Speelt er vanzelf langer dan 3 seconden geluid, dan kan de bezoeker het pauzeren of stoppen, of het volume regelen los van het systeemvolume. |
| 2.2.2 Pauzeren, stoppen, verbergen | A | Beweegt er vanzelf iets langer dan 5 seconden naast andere inhoud, dan kan de bezoeker het pauzeren, stoppen of verbergen. |
| 2.3.1 Drie flitsen of onder de drempel | A | Niets flitst meer dan 3 keer per seconde, tenzij het onder de drempelwaarden blijft. |

Daar komt de videospeler bij. Elke knop moet met het toetsenbord werken (2.1.1) en een naam hebben die een schermlezer voorleest (4.1.2). Ook als de video zelf in orde is, kan de speler een bezoeker tegenhouden.

## Wat er niet in WCAG staat

Een klant stuurde ons een tabel die hun team zelf had opgesteld. Die was grotendeels goed. Eén regel komt niet uit WCAG: "Essentiële teksten moeten voldoende lang leesbaar zijn." Er is geen succescriterium met een minimale tijd voor tekst in beeld.

Tekst die alleen in beeld staat, valt onder 1.2.5: die moet ook in de audio. Let wel op hoe lang een tekst in beeld blijft. Iemand die langzaam leest, mist een tekst die na anderhalve seconde weg is. Een auditor keurt de video daar alleen niet op af.

## Hoe een auditor een video toetst

Wij kijken elke video in de steekproef helemaal of grotendeels af. Er is geen tool die dit voor je doet. Per video lopen we deze vragen langs:

1. Is de video vooraf opgenomen of live?
2. Zit er gesproken tekst of een betekenisvol geluid in? Dan moet er ondertiteling zijn, en die moet kloppen met wat er gezegd wordt.
3. Staat er iets in beeld dat je niet hoort? Een naam, een prijs, een webadres, een logo aan het eind? Dan is er audiodescriptie nodig.
4. Is de video alleen beeld, zonder geluid? Dan moet er een alternatief zijn: een tekst of een geluidsspoor.
5. Start er vanzelf geluid of beweging? Dan moet de bezoeker dat kunnen stoppen.
6. Werkt de speler met het toetsenbord en met een schermlezer?

Bij vraag 3 gaat het vaak mis in het gesprek met een klant. Audiodescriptie is lang niet altijd nodig. Zegt de voice-over al alles wat er in beeld te zien is, dan voldoet de video aan 1.2.5 zonder extra audiospoor. Dat werken we uit in het artikel over [audiodescriptie](/blog/audiodescriptie-wanneer-nodig/).

## Uitzonderingen voor overheidsorganisaties

Het Besluit digitale toegankelijkheid overheid kent twee uitzonderingen voor video:

- **Video die vóór 23 september 2020 is gepubliceerd.** Die hoeft niet toegankelijk te zijn. Wij nemen een video alleen onder deze uitzondering als de datum op de pagina zelf staat. De uploaddatum op YouTube telt niet, want die kan afwijken van het moment waarop de video op de website kwam.
- **Live video.** Een livestream hoeft geen live ondertiteling te hebben. Blijft de opname daarna online staan, dan gelden de eisen voor vooraf opgenomen video wel.

Beide uitzonderingen gaan over de inhoud van de video. De speler moet altijd toegankelijk zijn, ook bij een oude video of een livestream.

Meer over de uitzonderingen staat op [DigiToegankelijk: geluid, bewegend beeld en filmpjes](https://www.digitoegankelijk.nl/wetgeving/specifieke-situaties/geluid-bewegend-beeld-en-filmpjes).

## Geluid en beweging die vanzelf starten

Een video die vanzelf begint te spelen raakt aan twee criteria. Bij geluid langer dan 3 seconden moet de bezoeker het kunnen pauzeren of stoppen, of het volume los van het systeemvolume kunnen regelen (1.4.2). Iemand met een schermlezer hoort anders de eigen schermlezer niet meer boven de video uit.

Bij beweging langer dan 5 seconden die naast andere inhoud staat, moet de bezoeker de video kunnen pauzeren, stoppen of verbergen (2.2.2). Een achtergrondvideo in een banner is daar het bekendste voorbeeld van. Zo'n video heeft meestal ook geen alternatief nodig als hij alleen decoratief is, maar een pauzeknop blijft verplicht.

## Waar je begint

Heb je veel video's, begin dan bij de nieuwste en de meest bekeken. Zet ondertiteling er als eerste bij, want dat is het meest voorkomende probleem en het snelst op te lossen. Kijk daarna per video of er iets in beeld staat dat niet in de audio zit. Laat je video's maken door een bureau, spreek dan vóór de opname af wat er in het script komt. Achteraf een beschrijving toevoegen is duurder dan het meteen in de voice-over zetten.

Wil je de eisen per succescriterium nalezen, dan staan ze ook in onze uitleg over [1.2.2 Ondertiteling](/blog/sc-1-2-2-wat-betekent-ondertiteling-vooraf-opgenomen/), [1.2.3 Audiodescriptie of media-alternatief](/blog/sc-1-2-3-wat-betekent-audiodescriptie-of-media-alternatief-vooraf-opgenomen/) en [1.2.5 Audiodescriptie](/blog/sc-1-2-5-wat-betekent-audiodescriptie/).
