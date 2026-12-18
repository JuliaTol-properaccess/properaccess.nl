---
title: "Koppen, lijsten en alinea's"
section_number: 1
chapter_number: 1
locked: false
description: "Maak koppen en lijsten met de knoppen van je tekstbewerker, zodat een schermlezer de opbouw van je pagina voorleest."
points: 10
layout: "academy"
---

## Waarom de opbouw telt

Bezoekers scannen de koppen en kiezen waar ze gaan lezen. Iemand met een schermlezer doet hetzelfde, met het toetsenbord. Een schermlezer kan een lijst geven van alle koppen op de pagina. Met één toets spring je naar de volgende kop, zonder de tekst ertussen.

In die koppenlijst staat alleen tekst die je als kop hebt ingesteld. Tekst die je vet en groter hebt gemaakt, staat er niet in. Op het scherm zien de twee er hetzelfde uit. Voor wie de koppenlijst gebruikt, bestaat de tweede kop niet.

Met lijsten werkt het net zo. Bij een echte lijst zegt de schermlezer vooraf hoeveel punten er komen, bijvoorbeeld "lijst met 4 items". Bij losse regels met een streepje ervoor hoort de bezoeker alleen regels tekst.

## Wat WCAG vraagt

Het belangrijkste criterium is **succescriterium 1.3.1 Informatie en relaties**, niveau A. De Engelse tekst van WCAG 2.2:

<blockquote lang="en">
<p>Information, structure, and relationships conveyed through presentation can be programmatically determined or are available in text.</p>
</blockquote>

Wat eruitziet als een kop, moet ook als kop zijn ingesteld. Wat eruitziet als een lijst, moet een lijst zijn. Bij onze audits is 1.3.1 de grootste bron van bevindingen op content.

Voor de tekst van een kop is er een tweede criterium: **succescriterium 2.4.6 Koppen en labels**, niveau AA. Een kop beschrijft het onderwerp van het stuk eronder.

Dat zijn twee aparte eisen. Een kop kan aan de ene voldoen en de andere niet halen. Een nette "Kop 2" met de tekst "Overig", boven een stuk over parkeren, voldoet aan 1.3.1 en niet aan 2.4.6.

## Koppen

### Maak een kop met de keuzelijst, niet met de knop voor vet

Elke tekstbewerker heeft een keuzelijst met "Alinea", "Kop 2", "Kop 3" en verder. Die keuze krijgt de schermlezer door. De knoppen voor vet, cursief en tekstgrootte veranderen alleen hoe de tekst eruitziet.

<div class="academy-example">
<div class="academy-example__header">Voorbeeld: een tussenkop boven een alinea</div>
<div class="academy-example__bad">
<p class="academy-example__label">Fout</p>

Je typt "Openingstijden", selecteert het woord en maakt het vet en groter.

Op het scherm staat een kop. De schermlezer leest "Openingstijden" voor als gewone tekst, en het woord staat niet in de koppenlijst.

</div>
<div class="academy-example__good">
<p class="academy-example__label">Goed</p>

Je typt "Openingstijden" en kiest in de keuzelijst "Kop 2".

De schermlezer zegt "kop niveau 2, Openingstijden". De bezoeker kan er met één toets naartoe springen.

</div>
</div>

Het omgekeerde komt ook voor. Een gewone zin krijgt "Kop 3", omdat de letter dan groter wordt. De schermlezer kondigt dan een kop aan, en er volgt geen nieuw onderdeel. In onze rapporten heet die bevinding "Gewone tekst staat tussen de koppen". Wil je dat een zin opvalt? Vraag de beheerder van de website om opmaak die daarvoor bedoeld is.

### Begin bij Kop 2 en zet geen twee koppen direct onder elkaar

Meestal maakt het titelveld van de pagina de hoofdkop. Die typ je niet nog een keer in de tekst. Je eigen koppen beginnen bij "Kop 2".

Koppen vormen samen de inhoudsopgave van de pagina. Onder Kop 2 komt Kop 3, en daaronder Kop 4.

Staan er twee koppen van hetzelfde niveau direct onder elkaar, zonder tekst ertussen, dan is dat een fout. De eerste kop kondigt dan geen onderdeel aan. Vaak hoort de tweede een niveau lager.

Sla bij voorkeur ook geen niveau over, zoals van Kop 2 meteen naar Kop 4. WCAG keurt een overgeslagen niveau niet af. Wie de koppenlijst gebruikt, denkt dan wel dat er een onderdeel ontbreekt.

<div class="academy-tip">
<p class="academy-tip__title">De voorleesproef</p>

Lees alleen je koppen achter elkaar, zonder de tekst ertussen. Klinkt dat als de inhoudsopgave van je pagina? Dan is de opbouw goed. Hoor je een losse zin, of mist er een onderwerp, dan zit daar een fout.

</div>

### Schrijf in de kop waar het stuk over gaat

"Ga naar", "Meer informatie" en "Overig" zeggen niet wat eronder staat. In de koppenlijst staat een kop zonder de tekst eromheen. De kop moet het onderwerp dus zelf noemen. Schrijf "Openingstijden in de zomer" in plaats van "Meer informatie". Dit valt onder 2.4.6.

Een kop hoeft niet uniek te zijn. Staat er twee keer de kop "Kosten" op een pagina, en is uit de koppen erboven duidelijk waarover, dan is dat geen fout.

### Wat geen fout is

Op deze twee punten krijgen redacties vaak opmerkingen, terwijl WCAG er niets over eist:

- **Meer dan één hoofdkop op een pagina.** Eén hoofdkop maakt de inhoudsopgave duidelijker. Geen succescriterium verbiedt een tweede.
- **Een kop die anders is dan de paginatitel.** Dat mag.

## Lijsten

### Maak een lijst met de knop voor een lijst

Zet je zelf een streepje, sterretje of "1." voor elke regel, dan ziet het eruit als een lijst. Voor de schermlezer zijn het losse regels tekst. Gebruik de knop voor een opsomming of een genummerde lijst in de werkbalk.

<div class="academy-example">
<div class="academy-example__header">Voorbeeld: wat je meeneemt naar de afspraak</div>
<div class="academy-example__bad">
<p class="academy-example__label">Fout</p>

Je typt drie regels, met voor elke regel een streepje en een spatie: "- je paspoort", "- een pasfoto", "- het formulier".

De schermlezer leest drie regels tekst. Dat het er drie zijn en dat ze bij elkaar horen, hoort de bezoeker niet.

</div>
<div class="academy-example__good">
<p class="academy-example__label">Goed</p>

Je typt de drie regels zonder streepje, selecteert ze en klikt op de knop voor een opsomming.

De schermlezer zegt "lijst met 3 items" en leest de punten één voor één voor.

</div>
</div>

Sommige tekstbewerkers maken zelf een lijst als je een regel begint met een streepje of "1.". Andere doen dat niet. Controleer het dus.

### Kies de goede soort lijst

Een genummerde lijst gebruik je als de volgorde telt, zoals bij stappen. Een opsomming met bolletjes gebruik je als de volgorde niet uitmaakt.

### Een lijst is geen opmaak

Gebruik de knop voor een lijst niet om tekst te laten inspringen. De schermlezer kondigt dan een lijst aan die er niet is.

## Alinea's

### Eén Enter is een nieuwe alinea

Met Enter begin je in de meeste tekstbewerkers een nieuwe alinea. Met Shift+Enter begin je een nieuwe regel binnen dezelfde alinea. Op het scherm lijkt het verschil klein. Een schermlezer kan van alinea naar alinea springen. Heb je een hele tekst met Shift+Enter getypt, dan is het voor de schermlezer één lange alinea.

Gebruik Shift+Enter alleen waar de regels echt bij elkaar horen, zoals de regels van een adres.

### Geen lege alinea's voor witruimte

Druk je twee keer op Enter om meer ruimte te krijgen, dan staat er een lege alinea in je tekst. Wie met de pijltjestoetsen door de tekst gaat, komt die lege regels tegen. De ruimte tussen alinea's regelt de vormgeving van de website. Is die ruimte te klein, meld dat dan bij de beheerder.

### Wat jij in handen hebt, en wat niet

De koppen en lijsten in het menu, de zijbalk en de voettekst zitten in het ontwerp van de website. Daar kun je in de tekstbewerker niet bij. Die horen bij het werk van de developers. Jouw deel is de tekst die je zelf in het tekstveld zet.

{{< academy-cms niveau="2" >}}
1. Typ eerst de tekst van je kop.
2. Zet de cursor in die regel en kies in de keuzelijst het niveau. Je eerste kop in de tekst is meestal "Kop 2". Een onderdeel daarvan wordt "Kop 3".
3. Gebruik de knop voor vet alleen voor een paar woorden in een zin, nooit voor een kop.
4. Typ de punten van een lijst zonder streepje of nummer ervoor. Selecteer ze en klik op de knop voor een opsomming of een genummerde lijst.
5. Begin een nieuwe alinea met Enter. Gebruik Shift+Enter alleen voor regels die bij elkaar horen, zoals een adres.
6. Haal lege alinea's weg die je alleen voor witruimte had toegevoegd.
{{< /academy-cms >}}

{{< academy-controle niveau="2" >}}
Je hebt hiervoor alleen je browser nodig.

1. Klik in de tekstbewerker in elke tussenkop. Staat in de keuzelijst "Kop 2", "Kop 3" of lager? Staat er "Alinea", dan is het geen kop.
2. Doe de voorleesproef: lees alleen de koppen achter elkaar. Staan er twee koppen direct onder elkaar, of hoor je een losse zin? Sla je een niveau over, pas dat dan bij voorkeur ook aan.
3. Lees elke koptekst zonder de tekst eronder. Weet je waar het stuk over gaat?
4. Klik in een lijst. Is de knop voor een lijst in de werkbalk actief? Zo niet, dan heb je losse regels getypt.
5. Gebruik de [WCAG Radar](/tools/wcag-radar/) van Proper Access op de gepubliceerde pagina. Die laat alle koppen met hun niveau zien en waarschuwt als je een niveau overslaat.
{{< /academy-controle >}}

## Veelgemaakte fouten

- **Vette of grote tekst als kop**, zonder dat de kop in de keuzelijst is ingesteld.
- **Een kop voor tekst die geen kop is**, alleen om de letter groter te maken.
- **Twee koppen van hetzelfde niveau direct onder elkaar**, zonder tekst ertussen.
- **Een koptekst die niets zegt**, zoals "Meer informatie" of "Overig".
- **Een lijst met getypte streepjes of nummers** in plaats van de knop voor een lijst.
- **Een lange tekst met Shift+Enter**, waardoor alle alinea's één alinea worden.

## WCAG-succescriteria

| Succescriterium | Niveau | Toelichting |
|---|---|---|
| **1.3.1** Informatie en relaties | A | Een kop is als kop ingesteld en een lijst als lijst |
| **2.4.6** Koppen en labels | AA | De tekst van een kop beschrijft het onderwerp |

## Verder lezen

- [Wat betekent 2.4.6 Koppen en labels?](/blog/sc-2-4-6-wat-betekent-koppen-en-labels/)
- [WCAG Radar](/tools/wcag-radar/), om de koppen van een pagina te bekijken

---

## Quiz

<div class="academy-quiz" id="quiz-tekst-structureren">

<fieldset class="academy-quiz__question" data-question="1">
<legend class="academy-quiz__q-text"><strong>Vraag 1.</strong> Je wilt een tussenkop boven een alinea zetten. Wat doe je?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q1" value="a" />
<span>De tekst selecteren en vet maken</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="b" />
<span>In de keuzelijst "Kop 2" of "Kop 3" kiezen, passend bij de opbouw</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="c" />
<span>De tekst groter maken met de knop voor tekstgrootte</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="d" />
<span>De tekst in hoofdletters typen</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. Alleen de keuzelijst maakt een kop die in de koppenlijst van een schermlezer staat.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Vet, groter en hoofdletters veranderen alleen hoe de tekst eruitziet. De schermlezer leest het voor als gewone tekst.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="2">
<legend class="academy-quiz__q-text"><strong>Vraag 2.</strong> Op een pagina staat Kop 2 "Tarieven", direct daaronder Kop 2 "Zakelijk", en dan pas tekst. Wat is er aan de hand?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q2" value="a" />
<span>Niets, twee keer Kop 2 mag altijd</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="b" />
<span>"Zakelijk" hoort bij "Tarieven" en had Kop 3 moeten zijn</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="c" />
<span>"Tarieven" moet Kop 1 worden</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="d" />
<span>Er mogen geen twee koppen op een pagina staan</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. Zonder tekst ertussen kondigt "Tarieven" geen onderdeel aan. "Zakelijk" valt eronder, dus een niveau lager.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Twee keer Kop 2 op een pagina mag, als er tekst onder de eerste staat. Hier hoort "Zakelijk" bij "Tarieven", dus het wordt Kop 3.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="3">
<legend class="academy-quiz__q-text"><strong>Vraag 3.</strong> Boven een stuk over parkeren staat een goed ingestelde Kop 2 met de tekst "Overig". Voldoet dat?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q3" value="a" />
<span>Ja, want de kop is goed ingesteld</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="b" />
<span>Nee, het voldoet aan 1.3.1 maar niet aan 2.4.6, want "Overig" zegt niet waar het stuk over gaat</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="c" />
<span>Nee, een kop moet minstens drie woorden lang zijn</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="d" />
<span>Ja, als het de laatste kop op de pagina is</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Goed. 1.3.1 gaat over het instellen van de kop, 2.4.6 over de tekst. Noem het onderwerp, bijvoorbeeld "Parkeren en bereikbaarheid".</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. De kop is goed ingesteld, dus 1.3.1 is gehaald. Maar uit "Overig" kun je niet opmaken dat het stuk over parkeren gaat. Dat is een fout op 2.4.6.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="4">
<legend class="academy-quiz__q-text"><strong>Vraag 4.</strong> Je typt vier regels met voor elke regel een streepje. Wat hoort iemand met een schermlezer?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q4" value="a" />
<span>"Lijst met 4 items", en dan de punten</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="b" />
<span>Vier losse regels tekst, zonder dat het een lijst is</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="c" />
<span>Niets, streepjes worden overgeslagen</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="d" />
<span>Vier koppen</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. Alleen met de knop voor een lijst wordt het een lijst. Controleer het, want sommige tekstbewerkers maken er zelf een lijst van en andere niet.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Getypte streepjes maken geen lijst. Gebruik de knop voor een opsomming, dan zegt de schermlezer hoeveel punten er komen.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="5">
<legend class="academy-quiz__q-text"><strong>Vraag 5.</strong> De koppen in de voettekst van de website kloppen niet. Wie lost dat op?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q5" value="a" />
<span>De webredactie, in de tekstbewerker</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="b" />
<span>De developers, want de voettekst zit in het ontwerp van de website</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="c" />
<span>Niemand, een voettekst heeft geen koppen nodig</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="d" />
<span>De auditor</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Goed. Wat op elke pagina hetzelfde is, zit in het ontwerp van de website. Meld het bij de developers.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. In de tekstbewerker kun je niet bij de voettekst. Meld het bij de developers en werk aan de koppen in je eigen tekst.</p>
</div>
</div>
</fieldset>

</div>
