---
title: "Tekst en leesvolgorde in een toegankelijke PDF"
date: 2026-08-28
slug: "tekst-en-leesvolgorde-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "leesvolgorde"
description: "De leesvolgorde bepaalt in welke volgorde een schermlezer de tekst voorleest. Die kan anders zijn dan hoe het op de pagina staat."
---

De leesvolgorde bepaalt in welke volgorde een schermlezer de tekst voorleest. Die kan anders zijn dan hoe het op de pagina staat.

**WCAG-succescriterium:** 1.1.1 Niet-tekstuele content, 1.3.1 Info en relaties, 1.3.2 Betekenisvolle volgorde, 1.3.3 Zintuiglijke eigenschappen, 3.3.7 Overbodige invoer (alle A)

## Zo hoort het

De tagstructuur legt ook vast in welke volgorde de tekst gelezen wordt, en die volgorde staat los van hoe het op de pagina staat. Bij twee kolommen naast elkaar kan de tagvolgorde regel voor regel van links naar rechts lopen, terwijl je visueel eerst de hele linkerkolom leest.

Verder hoort een alinea één alinea te zijn, en hoort een instructie te werken voor wie de pagina niet ziet.

## Wat er vaak misgaat

- De volgorde in de tags is niet de volgorde waarin je het document leest.
- Afbeeldingen staan achteraan in de leesvolgorde, terwijl ze midden op pagina 2 horen. Een schermlezer noemt ze dan pas nadat de hele tekst is voorgelezen.
- Een instructie verwijst naar plek, vorm of kleur: "de knop rechtsonder", "het rode kader".
- Elke regel van een alinea zit in een eigen tag, of er staan lege alinea's tussen als witruimte. In onze meting: 290 van de 2.158 alinea's, in 12 van de 16 getagde documenten.
- Kopiëren staat uit in een document met invulbare velden. Wie gegevens uit het document in de velden moet overnemen, kan alleen overtypen.
- In de tekstlaag staat iets anders dan op de pagina. Een ligatuur (twee letters als één teken, zoals "fi") kan als een teken uit het privégebied van Unicode worden uitgelezen. Dan staat in het bestand een ander teken dan op de pagina. Ook een ontbrekende spatie tussen woorden kan hier voorkomen. In onze toetsbank: 32 tekens uit het privégebied in 2 van de 33 documenten, 3 keer de ligatuur "fi" en 29 keer een opsommingsbol.
- Er staat een spatie tussen elke letter: "S t a p p e n" in plaats van "Stappen". Hulpsoftware krijgt losse letters, en een schermlezer kan ze één voor één voorlezen. In een klant-PDF uit PowerPoint vonden we dit in 24 stukken tekst.
- De tekens hebben geen Unicode-waarde. Op het scherm staan gewone letters, maar in het bestand staat niet welke letter bij een teken hoort. Hulpsoftware moet dan raden. In een klant-PDF van 6 pagina's gold dat voor 10.663 van de 11.166 tekens.
- Eén link staat als twee of meer links in de structuur. Dan hoor je twee aankondigingen met elk een deel van de tekst, en in de lijst met links van het document staan twee halve linkteksten. In onze toetsbank: 23 gevallen op 275 links.

## Waar je het oplost

De leesvolgorde volgt de volgorde van het bronbestand. Zet zwevende tekstvakken en afbeeldingen op de plek waar ze gelezen horen te worden, en verwijs in de tekst niet naar een plek, een vorm of een kleur.

Krijg je een PDF met tekens zonder Unicode-waarde, vraag dan het bronbestand op en maak de PDF opnieuw.

## Hoe je het nakijkt

Gebruik voor de leesvolgorde niet "Opnieuw plaatsen" (reflow) in Acrobat en niet de voorleesfunctie. Volgens [documenten-en-toegankelijkheid.nl](https://documenten-en-toegankelijkheid.nl/leesvolgorde-pdf/) volgt reflow de PDF-specificatie niet, en geeft de voorleesfunctie geen indicatie of de volgorde in de tags klopt. Een goede uitkomst zegt dus niets over de leesvolgorde. Die site raadt de schermlezervoorvertoning van PAC aan, een controleprogramma voor PDF-toegankelijkheid. Wij raden aan het document ook met een schermlezer te lezen.

Kopieer ook een stuk tekst uit de PDF en plak het in een teksteditor. Staan er spaties tussen de letters, dan krijgt hulpsoftware die tekst ook zo. Voor tekens zonder Unicode-waarde werkt dat niet altijd: kopiëren geeft soms toch de goede letters, ook als het bestand ze niet heeft. Controleer de PDF daarvoor in onze controle.

## Zo doe je het in onze tool

[Een PDF controleren met onze PDF-tool](https://pdf.properaccess.nl/controleren) is gratis en zonder account.

1. Controleer de PDF. De controle meldt tekst met tekens zonder Unicode-waarde.
2. Zet de PDF om naar HTML. De tool haalt de spaties tussen de letters dan zelf weg. Waar het ene woord ophoudt en het volgende begint, ziet hij niet altijd: "B e s l u i t v a n" wordt "Besluitvan". Zet die spatie in de editor zelf terug.
3. Zie je in een document dat je eerder hebt omgezet nog woorden met spaties tussen de letters, kies dan de regel en onder **Meer opties** **Spaties tussen letters weghalen**. Vink je meerdere regels aan, dan werkt het op al die regels tegelijk. Een kort woord met spaties haal je zelf weg.
4. Een letter zonder Unicode-waarde herstelt de tool alleen als het bestand zelf bevestigt welke letter het is. Letters waarbij de tool moest aannemen welke het waren, staan in de editor onder **Aangenomen tekst, lees na**. Lees de tekst in de editor daarom na tegen de pagina.
5. Een teken dat software niet kan lezen, krijgt in de editor een stippellijn en een melding. Een ligatuur, zoals fi als één teken, krijgt een stippellijn en een advies. Met de knop **Vervang door gewone letters** komen er losse letters voor in de plaats.
