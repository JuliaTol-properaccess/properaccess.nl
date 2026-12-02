---
title: "Tekst en leesvolgorde"
meta_title: "Tekst en leesvolgorde in een PDF | Kennisbank PDF-toegankelijkheid | Proper Access"
description: "De leesvolgorde bepaalt in welke volgorde een schermlezer de tekst voorleest. Die kan anders zijn dan hoe het op de pagina staat."
layout: "pdf-kennisbank"
weight: 80
---

De leesvolgorde bepaalt in welke volgorde een schermlezer de tekst voorleest. Die kan anders zijn dan hoe het op de pagina staat.

WCAG-succescriterium: 1.3.1 Info en relaties, 1.3.2 Betekenisvolle volgorde, 1.3.3 Zintuiglijke eigenschappen, 3.3.7 Overbodige invoer (alle A)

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
- Eén link staat als twee of meer links in de structuur. Dan hoor je twee aankondigingen met elk een deel van de tekst, en in de lijst met links van het document staan twee halve linkteksten. In onze toetsbank: 23 gevallen op 275 links.

## Waar je het oplost

De leesvolgorde volgt de volgorde van het bronbestand. Zet zwevende tekstvakken en afbeeldingen op de plek waar ze gelezen horen te worden, en verwijs in de tekst niet naar een plek, een vorm of een kleur.

## Hoe je het nakijkt

Gebruik voor de leesvolgorde niet "Opnieuw plaatsen" (reflow) in Acrobat en niet de voorleesfunctie. Volgens documenten-en-toegankelijkheid.nl volgt reflow de PDF-specificatie niet, en geeft de voorleesfunctie geen indicatie of de volgorde in de tags klopt. Een goede uitkomst zegt dus niets over de leesvolgorde. Die site raadt de schermlezervoorvertoning van PAC aan, een controleprogramma voor PDF-toegankelijkheid. Wij raden aan het document ook met een schermlezer te lezen.

## Verder lezen

- [Een PDF controleren op toegankelijkheid](/tools/pdf-toegankelijk/pdf-controleren/)
- [Wat de tool controleert en waar hij ophoudt](/tools/pdf-toegankelijk/wat-we-controleren/)
- [Controleer je PDF](https://pdf.properaccess.nl/controleren)
- [Alle onderwerpen in de kennisbank](/tools/pdf-toegankelijk/kennisbank/)
