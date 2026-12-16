---
title: "Het W3C over AI-agents op het web: de publicatie uitgelegd"
date: 2026-12-16
slug: "w3c-over-ai-agents-op-het-web"
categories:
  - "tips-en-tools"
doelgroepen:
  - "webredactie"
  - "manager"
tags:
  - "AI"
  - "W3C"
  - "alt-tekst"
  - "aria"
  - "schermlezer"
description: "Het W3C publiceerde in oktober 2026 een discussiestuk over het web in de tijd van AI-agents. Toegankelijkheid voor mensen gaat voor, staat erin. Wat er in het stuk staat, in gewone taal, en wat je er nu mee kunt."
meta_title: "Het W3C over AI-agents op het web, uitgelegd"
meta_description: "Wat het W3C schrijft over AI-agents op het web en toegankelijkheid. In gewone taal, met twee dingen die je nu al kunt doen."
keywords:
  - W3C AI-agents
  - AI-agents toegankelijkheid
  - W3C State of the Web in the AI Era
  - alt-teksten AI
  - agentic web
image: "/images/blog/ai-wcag-serie.svg"
---

Op 21 oktober 2026 publiceerde het W3C een stuk over het web in de tijd van AI-agents: AI-assistenten die namens mensen websites gebruiken. Bij Cloudflare werd in 2026 meer dan de helft van het verkeer niet door een mens gestart.

Het W3C zet in het stuk één regel voorop: toegankelijkheid voor mensen gaat voor. Het stuk is Engels en technisch. Hieronder staat de inhoud in gewone taal.

## Wat kun je er nu mee?

Er komen nog geen nieuwe regels uit dit stuk. Twee punten raken wel aan het werk op een communicatieafdeling:

- **Lees alt-teksten van AI na voordat je ze publiceert.** Het W3C schrijft dat die niet altijd kloppen. Stel, je plaatst een foto van de opening van je nieuwe kantoor. De AI maakt er "Een groep mensen voor een gebouw" van. Wie de foto niet ziet, hoort dan niet wie het lint doorknipt en wat er wordt geopend.
- **Vraag je webbureau naar de gevolgen voor screenreaders.** Zegt je bureau of developer dat ze de website "klaarmaken voor AI"? Vraag dan of een screenreader de pagina daarna nog net zo goed voorleest.

## Wie is het W3C?

Het World Wide Web Consortium (W3C) is de internationale organisatie die de standaarden voor het web maakt. HTML komt van het W3C. De Web Content Accessibility Guidelines (WCAG) ook: de richtlijnen voor toegankelijke websites. Bedrijven, overheden en specialisten werken in werkgroepen van het W3C samen aan die standaarden.

## Wat voor stuk is het?

Het stuk heet <span lang="en">"W3C and the State of the Web in the AI Era"</span>. Philippe Le Hegaret schreef het. Hij is bij het W3C verantwoordelijk voor de technische strategie.

Het is een discussiestuk. Het is geen standaard en geen officieel standpunt van het W3C. Het stuk is geschreven voor TPAC 2026, de jaarlijkse bijeenkomst van de werkgroepen van het W3C. Daar is het op 29 oktober 2026 besproken. Er staan wel eerste aanbevelingen in voor de werkgroepen. Het stuk laat zien waar het W3C de komende tijd aan wil werken.

## Waar gaat het over?

Het gaat over AI-agents. Een AI-agent is een programma dat namens iemand websites bezoekt en daar iets doet. Het zoekt informatie op, vult een formulier in of plaatst een bestelling. De persoon geeft de opdracht en de agent voert die uit.

Stel, je vraagt een AI-assistent om een treinkaartje naar Utrecht te kopen. De assistent opent de website, zoekt een trein, vult je gegevens in en vraagt jou om de betaling goed te keuren. Jij hebt de website zelf niet gezien.

![](/images/blog/w3c-agent-voert-opdracht-uit.svg)

Het web is gebouwd met het idee dat er een mens achter het scherm zit. Het stuk heeft een hoofdstuk over aannames die al lang gelden voor het web en die nu veranderen, omdat steeds vaker een agent de pagina bezoekt.

## Hoeveel verkeer komt al van AI?

Het stuk noemt cijfers van bedrijven die internetverkeer meten. Het cijfer van Cloudflare staat bovenaan dit artikel. Een ander voorbeeld komt van HUMAN Security. Dat bedrijf keek waar de bezoeken van agents in juni 2026 terechtkwamen:

<ul class="prijsbalken">
  <li class="prijsbalk prijsbalk--nadruk">
    <span class="prijsbalk__label">Product- en zoekpagina's</span>
    <span class="prijsbalk__prijs">79%</span>
    <span class="prijsbalk__spoor" aria-hidden="true"><span class="prijsbalk__vulling" style="width: 79%"></span></span>
  </li>
  <li class="prijsbalk">
    <span class="prijsbalk__label">Pagina's om af te rekenen of te betalen</span>
    <span class="prijsbalk__prijs">2,3%</span>
    <span class="prijsbalk__spoor" aria-hidden="true"><span class="prijsbalk__vulling" style="width: 2.3%"></span></span>
  </li>
</ul>

In die meting zochten agents dus vooral en bekeken ze producten. Afrekenen deden ze nog weinig.

Het W3C schrijft er zelf bij dat de cijfers niet met elkaar te vergelijken zijn. Elk bedrijf meet een ander deel van het verkeer. Ook zijn landen in Azië en rond de Grote Oceaan te weinig vertegenwoordigd. De cijfers laten een richting zien. Een precies beeld geven ze niet.

## De negen uitgangspunten

De kern van het stuk is een lijst van 9 uitgangspunten voor het web. Ze vullen de bestaande ethische principes van het W3C aan. In gewone taal:

1. Het web is voor alle mensen, ook voor mensen die een agent voor zich laten werken.
2. Een agent die voor iemand werkt, moet trouw zijn aan die persoon, open zijn over wat hij doet en veilig werken.
3. Mensen houden de controle. Voor een belangrijke handeling, zoals een betaling, geeft de persoon zelf toestemming. De persoon kan zien wat de agent doet, het terugdraaien en zelf kiezen welke agent die gebruikt.
4. Er blijft één web voor de hele wereld. Er komen geen aparte routes die alleen AI kan gebruiken.
5. De beveiliging die nu op het web geldt, geldt ook voor agents.
6. Makers van content hebben iets te zeggen over het gebruik van hun werk door AI, bijvoorbeeld om AI te trainen. De afspraken daarover moeten door machines te lezen zijn.
7. Toegankelijkheid voor mensen gaat voor.
8. Je moet kunnen controleren of iets te vertrouwen is, bijvoorbeeld waar informatie vandaan komt.
9. Het web moet duurzaam zijn. Wat AI aan energie en middelen kost, moet zichtbaar zijn.

## Wat zegt het stuk over toegankelijkheid?

Punt 7 is het duidelijkst. Het W3C schrijft: <span lang="en">"Accessibility for people comes first."</span> De opbouw van een pagina, de alt-teksten en wat de maker bedoelde, mogen niet voor machines worden aangepast als mensen daar last van krijgen.

![](/images/blog/w3c-mens-gaat-voor.svg)

Toegankelijkheid komt ook terug bij de risico's, de kansen en de aanbevelingen.

### De risico's

**Code die voor AI wordt aangepast.** Een website bevat code die een screenreader vertelt wat er op de pagina staat. Het W3C waarschuwt dat developers die code kunnen gaan aanpassen voor agents. Dan werkt de pagina slechter voor mensen die een screenreader gebruiken. Ook kan iemand in die code een verborgen opdracht voor een AI zetten.

{{< notice type="info" title="Voor wie meer wil weten: ARIA en prompt injection" >}}
De code voor de screenreader heet ARIA. Die vertelt bijvoorbeeld dat iets een knop of een menu is. Een opdracht voor een AI die iemand in die code verstopt, heet prompt injection. Het W3C wil richtlijnen om dit te voorkomen.
{{< /notice >}}

**Alt-teksten van AI.** AI kan alt-teksten maken: de beschrijving van een afbeelding voor wie de afbeelding niet ziet. Volgens het W3C mogen die een alt-tekst die iemand zelf schreef niet helemaal vervangen.

**Vooroordelen.** AI leert van bestaande data. Daarin zitten vooroordelen. Daardoor kan AI de behoeften van gebruikers verkeerd inschatten.

**Meer problemen in grote websites.** Volgens het W3C kan AI de toegankelijkheidsproblemen die al in grote, bestaande websites zitten, groter maken.

### De kansen

Het stuk noemt ook wat AI kan opleveren voor toegankelijkheid:

- automatische audiodescriptie, een gesproken beschrijving van wat er in een video te zien is
- automatische gebarentaal
- betere live ondertiteling
- vertalen en voorlezen
- een layout die zich aanpast aan de gebruiker
- documenten lezen die niet toegankelijk zijn
- samenvattingen, die neurodivergente mensen kunnen helpen

### De aanbevelingen

Het W3C vraagt de werkgroepen om steeds 2 lijstjes te maken. Wat heeft een agent nodig? En wat heeft een mens nodig? Als die twee botsen, gaan de behoeften van de mens voor.

Twee werkgroepen krijgen een opdracht over toegankelijkheid:

- De werkgroep die over ARIA gaat, schrijft richtlijnen tegen het misbruik van ARIA voor agents. Daar horen ook opdrachten voor AI bij die in de code zijn verstopt.
- De werkgroep <span lang="en">Accessible Platform Architectures</span> (APA) zoekt uit hoe agents en hulpmiddelen zoals een screenreader dezelfde informatie van een pagina kunnen gebruiken, zonder dat die informatie slechter wordt.

Het W3C stuurde een vragenlijst over AI naar 48 werkgroepen. De helft gaf antwoord. In die antwoorden waarschuwden deelnemers van de ARIA-werkgroep al: pas ARIA niet aan voor agents als mensen daar last van krijgen.

## Vragen over AI en je website?

Wil je weten of een aanpassing voor AI gevolgen heeft voor de toegankelijkheid van je website? [Neem contact met ons op](/contact/), dan kijken we mee.

## Bronnen

- [W3C and the State of the Web in the AI Era (W3C, oktober 2026)](https://www.w3.org/2026/10/w3c-and-state-of-web-in-ai-era.html)
- [Aankondiging van het stuk op de site van het W3C (21 oktober 2026)](https://www.w3.org/news/2026/w3c-and-the-state-of-the-web-in-the-ai-era/)
- [Reacties en vragen over het stuk op GitHub](https://github.com/w3c/webai-roadmap/issues)
