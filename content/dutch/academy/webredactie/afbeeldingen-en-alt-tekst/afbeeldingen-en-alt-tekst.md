---
title: "Afbeeldingen en alt-tekst"
section_number: 3
chapter_number: 1
locked: false
description: "Beslis per afbeelding of hij informatie geeft, en schrijf dan een alt-tekst die zegt wat de afbeelding vertelt."
points: 10
layout: "academy"
---

## Wat een schermlezer met je afbeelding doet

Een schermlezer kan een foto niet bekijken. Hij leest voor wat jij in het veld voor de alternatieve tekst hebt getypt. Dat veld heet in veel systemen "alt-tekst", "alternatieve tekst" of "beschrijving".

Is dat veld leeg, dan hangt het van je systeem af wat er gebeurt. Soms slaat de schermlezer de afbeelding over zonder iets te zeggen. Soms leest hij de bestandsnaam voor, zoals "IMG_4032.jpg". In beide gevallen mist de bezoeker wat de afbeelding vertelt.

## Wat WCAG vraagt

Het criterium is **succescriterium 1.1.1 Niet-tekstuele content**, niveau A. De Engelse tekst van WCAG 2.2 begint zo:

<blockquote lang="en">
<p>All non-text content that is presented to the user has a text alternative that serves the equivalent purpose, except for the situations listed below.</p>
</blockquote>

De alt-tekst doet dus hetzelfde werk als de afbeelding. Een van de uitzonderingen in het criterium is decoratie. Een afbeelding die alleen versiert, mag de schermlezer overslaan.

## Eerst de vraag: informatief of decoratief?

Bij elke afbeelding beslis je eerst wat hij doet. Stel jezelf deze vraag:

**Verliest de pagina informatie als je deze afbeelding weghaalt?**

- **Ja:** de afbeelding is informatief. Hij krijgt een alt-tekst die zegt wat de afbeelding vertelt.
- **Nee:** de afbeelding is decoratief. Hij krijgt geen alt-tekst, zodat de schermlezer hem overslaat.

Een foto van de wethouder bij een nieuwsbericht over haar bezoek is informatief. Een sfeerfoto van een kop koffie boven een artikel over openingstijden is meestal decoratief. Dezelfde foto kan op de ene pagina informatief zijn en op de andere decoratief. Je beslist het dus per plek.

<div class="academy-tip">
<p class="academy-tip__title">Hoe je "decoratief" aangeeft</p>

Dat verschilt per systeem. Sommige hebben een vinkje "Decoratieve afbeelding". In andere laat je het veld leeg. Vraag de beheerder van de website wat jouw systeem met een leeg veld doet. Leest de schermlezer dan de bestandsnaam voor, dan heb je dat vinkje nodig, of een aanpassing in het systeem.

</div>

## Zo schrijf je een goede alt-tekst

### Schrijf op waarom de afbeelding er staat

Vraag je af wat de bezoeker aan deze afbeelding heeft, op deze pagina. Dat schrijf je op.

<div class="academy-example">
<div class="academy-example__header">Voorbeeld: foto bij een nieuwsbericht over een nieuwe fietsbrug</div>
<div class="academy-example__bad">
<p class="academy-example__label">Fout</p>

Je typt in het veld: "Foto".

De schermlezer meldt een afbeelding en leest "Foto" voor. De bezoeker weet nu dat er een foto staat, maar niet wat erop staat.

</div>
<div class="academy-example__good">
<p class="academy-example__label">Goed</p>

Je typt in het veld: "De nieuwe fietsbrug over de Vaart, met fietsers in beide richtingen".

De schermlezer leest dat voor, en de bezoeker weet wat de foto laat zien.

</div>
</div>

### Begin niet met "afbeelding van"

De schermlezer zegt zelf al dat het een afbeelding is. "Afbeelding van een fietsbrug" wordt dan "afbeelding, afbeelding van een fietsbrug". Begin direct met wat er te zien is.

### Geen bestandsnamen en geen losse tekens

"fietsbrug_def_2026.jpg", "____" of "#" leest een schermlezer letterlijk voor. Typ gewone woorden.

### Herhaal niet wat er al staat

Staat er naast of onder de foto een tekst die al zegt wat erop staat, dan hoort de bezoeker het met een alt-tekst twee keer. Maak de afbeelding dan decoratief. Dat geldt ook voor een bijschrift. Voegt de foto meer toe dan het bijschrift, schrijf dan alleen dat extra deel op.

In onze rapporten heet deze bevinding "Alternatieve tekst zorgt voor herhaling van tekst".

### Tekst in een afbeelding hoort in de alt-tekst

Een banner met "Inschrijven kan tot 1 maart" is een afbeelding met informatie. Die tekst moet volledig in de alt-tekst staan.

Beter is het om zulke tekst als gewone tekst op de pagina te zetten. Gewone tekst kan iemand vergroten, in een ander lettertype zetten of laten voorlezen. Tekst in een afbeelding niet. Daar gaat het hoofdstuk over kleur en tekst in afbeeldingen verder op in.

### Een grafiek heeft meer nodig dan één zin

Bij een grafiek, een kaart of een infographic past de informatie niet in een korte alt-tekst. Geef dan twee dingen:

- een korte alt-tekst die zegt wat het is, bijvoorbeeld "Grafiek van het aantal aanvragen per maand in 2026"
- de inhoud in gewone tekst, direct onder de afbeelding of op een pagina waar je naar linkt

Jij weet het beste wat je lezer moet weten. Soms zijn dat alle getallen, en dan zet je ze in een tabel. Soms is het alleen de trend: "Het aantal aanvragen steeg van maart tot juni en daalde daarna weer."

### Een afbeelding als link

Is de afbeelding zelf een link, en staat er geen tekst bij? Beschrijf dan niet de afbeelding, maar waar de link heen gaat. Een foto van de zaal die naar het aanmeldformulier linkt, krijgt de alt-tekst "Aanmelden voor de informatieavond". Dat kwam ook voorbij in het hoofdstuk over linkteksten.

Staat er tekst op de afbeelding, zoals bij een flyer of een logo? Zet die tekst dan ook in de alt-tekst. Wie de computer met de stem bedient, noemt de woorden die hij ziet.

### Wat geen eis is

- **Een maximale lengte.** In het succescriterium staat geen aantal tekens. Een korte alt-tekst is wel prettiger om te horen. Past het niet in een paar zinnen, kies dan de aanpak voor een grafiek.
- **Een alt-tekst bij elke afbeelding.** Een decoratieve afbeelding hoort er juist geen te hebben.

### Wat jij in handen hebt, en wat niet

Jij gaat over de afbeeldingen die je zelf plaatst: in de tekst van een pagina, in een nieuwsbericht, als uitgelichte afbeelding bij een artikel, in een carrousel die je zelf vult.

Het logo, de iconen in het menu en de knoppen met een icoon zitten in het ontwerp van de website. Die horen bij het werk van de developers. Zie je daar een fout, meld het dan.

{{< academy-cms niveau="2" >}}
1. Upload de afbeelding of kies hem uit de mediabibliotheek.
2. Beslis of de pagina informatie verliest als de afbeelding weg is.
3. Verliest de pagina niets? Zet het vinkje "Decoratief" aan, of laat het veld voor de alt-tekst leeg als je systeem dat zo regelt.
4. Verliest de pagina wel iets? Typ in het veld wat de afbeelding op deze pagina vertelt, zonder "afbeelding van" ervoor.
5. Staat er tekst in de afbeelding, zet die tekst dan volledig in de alt-tekst.
6. Is het een grafiek of een kaart, typ dan een korte alt-tekst en zet de inhoud als tekst of tabel onder de afbeelding.
7. Gebruik je een afbeelding uit de mediabibliotheek opnieuw, kijk dan of de alt-tekst ook op deze pagina klopt. In sommige systemen hoort de alt-tekst bij de afbeelding in de mediabibliotheek, en komt hij op elke pagina mee.
{{< /academy-cms >}}

{{< academy-controle niveau="2" >}}
Je hebt hiervoor alleen je browser nodig.

1. Gebruik de [WCAG Radar](/tools/wcag-radar/) van Proper Access op de gepubliceerde pagina, met de check "Afbeeldingen en alt-tekst". Je ziet per afbeelding of er een alt-tekst is en wat erin staat. Of die tekst klopt, beslis je zelf.
2. Lees de alt-teksten op de pagina achter elkaar, zonder naar de afbeeldingen te kijken. Begrijp je de pagina dan nog? Hoor je iets twee keer?
3. Probeer de tekst in een banner te selecteren. Lukt dat niet, dan is het een afbeelding en moet de tekst in de alt-tekst.
4. Twijfel je bij een afbeelding? De [alt-tekst keuzehulp](/tools/alt-tekst-keuzehulp/) leidt je met een paar vragen naar het antwoord.
{{< /academy-controle >}}

## Veelgemaakte fouten

- **Een informatieve afbeelding als decoratief gemarkeerd**, zodat de schermlezer hem zonder melding overslaat.
- **Een alt-tekst die niet zegt wat de afbeelding vertelt**, zoals "Foto" of "Banner".
- **Een alt-tekst die het bijschrift of de tekst ernaast herhaalt.**
- **Een bestandsnaam of losse tekens** in de alt-tekst.
- **Tekst in een banner of carrousel die niet in de alt-tekst staat.**
- **Een grafiek met alleen "grafiek" als alt-tekst**, zonder de inhoud in tekst.

<div class="academy-tip">
<p class="academy-tip__title">Ook in pdf's</p>

Een ingescand document, zoals een ondertekende brief, is voor een schermlezer één grote afbeelding zonder tekst. Daar komt het hoofdstuk over documenten en pdf's op terug.

</div>

## WCAG-succescriteria

| Succescriterium | Niveau | Toelichting |
|---|---|---|
| **1.1.1** Niet-tekstuele content | A | Een informatieve afbeelding heeft een alt-tekst die hetzelfde vertelt; een decoratieve afbeelding wordt overgeslagen |

## Verder lezen

- [Decoratieve afbeeldingen](/blog/webshop-decoratieve-afbeeldingen/), over wanneer je het veld leeg laat
- [Afbeelding van prefix](/blog/webshop-afbeelding-van-prefix/), over "afbeelding van" aan het begin van een alt-tekst
- [Tekst in afbeelding](/blog/webshop-tekst-in-afbeelding/), het voorbeeld van een banner in een webshop
- [Alt-tekst schrijven](/blog/alt-tekst-keuzehulp/), de keuzehulp voor elke soort afbeelding

---

## Quiz

<div class="academy-quiz" id="quiz-afbeeldingen-en-alt-tekst">

<fieldset class="academy-quiz__question" data-question="1">
<legend class="academy-quiz__q-text"><strong>Vraag 1.</strong> Boven een artikel over de openingstijden van het zwembad staat een sfeerfoto van water. In de tekst staat alles over de openingstijden. Wat doe je met de foto?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q1" value="a" />
<span>Alt-tekst "Foto van water"</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="b" />
<span>Alt-tekst "Openingstijden zwembad"</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="c" />
<span>De foto als decoratief markeren</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="d" />
<span>De bestandsnaam laten staan</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="c" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. De pagina verliest niets als je de foto weghaalt. Met een alt-tekst hoort de bezoeker alleen iets dat niets toevoegt.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is c. Haal je de foto weg, dan mist de pagina geen informatie. Dan is de foto decoratief en slaat de schermlezer hem over.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="2">
<legend class="academy-quiz__q-text"><strong>Vraag 2.</strong> Onder een foto staat het bijschrift "Burgemeester De Vries opent de nieuwe bibliotheek". De foto laat niets anders zien. Wat zet je in de alt-tekst?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q2" value="a" />
<span>Hetzelfde als het bijschrift</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="b" />
<span>Niets: je markeert de foto als decoratief, want het bijschrift zegt het al</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="c" />
<span>"Afbeelding van de burgemeester"</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="d" />
<span>"Klik voor een grotere versie"</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. Met een alt-tekst hoort de bezoeker hetzelfde twee keer. Laat de foto meer zien dan het bijschrift, dan schrijf je alleen dat extra deel op.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Het bijschrift zegt al wat er te zien is. Herhaal je het in de alt-tekst, dan hoort de bezoeker het twee keer.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="3">
<legend class="academy-quiz__q-text"><strong>Vraag 3.</strong> Een banner zegt "Inschrijven kan tot 1 maart". Welke oplossing is het beste?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q3" value="a" />
<span>Alt-tekst "Banner"</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="b" />
<span>Alt-tekst "Inschrijven kan tot 1 maart"</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="c" />
<span>De tekst als gewone tekst op de pagina zetten</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="d" />
<span>De banner als decoratief markeren</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="c" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Goed. Gewone tekst kan iedereen vergroten en laten voorlezen. Kan dat in jouw systeem niet, zet dan de hele tekst in de alt-tekst, zoals in antwoord b.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is c. Antwoord b voldoet ook aan 1.1.1, maar tekst in een afbeelding kan niemand vergroten of in een ander lettertype zetten. Gewone tekst wel.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="4">
<legend class="academy-quiz__q-text"><strong>Vraag 4.</strong> Je plaatst een grafiek met het aantal bezoekers per maand. Wat doe je?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q4" value="a" />
<span>Alt-tekst "Grafiek"</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="b" />
<span>Alle getallen in de alt-tekst zetten, ook als het er veertig zijn</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="c" />
<span>Een korte alt-tekst die zegt wat de grafiek is, en de inhoud in gewone tekst eronder</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="d" />
<span>Niets, grafieken vallen buiten WCAG</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="c" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. De korte alt-tekst zegt wat het is. De inhoud staat in tekst of in een tabel, waar de bezoeker hem in zijn eigen tempo kan lezen.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is c. "Grafiek" zegt niet wat erin staat, en veertig getallen in een alt-tekst zijn niet te volgen. Zet de inhoud als tekst of tabel onder de grafiek.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="5">
<legend class="academy-quiz__q-text"><strong>Vraag 5.</strong> Het logo bovenaan elke pagina heeft geen alt-tekst. Wie lost dat op?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q5" value="a" />
<span>De webredactie, in de mediabibliotheek</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="b" />
<span>De developers, want het logo zit in het ontwerp van de website</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="c" />
<span>Niemand, een logo is decoratief</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="d" />
<span>De auditor</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Goed. Wat op elke pagina hetzelfde is, zit in het ontwerp. Meld het bij de developers.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Een logo is niet decoratief: het zegt van wie de website is, en is vaak een link naar de homepage. Het zit in het ontwerp, dus meld het bij de developers.</p>
</div>
</div>
</fieldset>

</div>
