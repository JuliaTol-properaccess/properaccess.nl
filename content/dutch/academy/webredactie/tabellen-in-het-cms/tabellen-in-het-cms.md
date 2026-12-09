---
title: "Tabellen in het CMS"
section_number: 5
chapter_number: 1
locked: false
description: "Maak een tabel met de tabelknop en stel de kopcellen in, zodat een schermlezer bij elke cel zegt waar hij bij hoort."
points: 10
layout: "academy"
---

## Wat een schermlezer met je tabel doet

Iemand die een tabel ziet, kijkt bij een getal even omhoog naar de kolom en opzij naar de rij. Zo weet je dat "€ 45" de prijs is van een volwassen abonnement.

Een schermlezer doet dat voor de bezoeker, als de tabel goed is ingesteld. Bij een echte tabel zegt hij eerst hoeveel rijen en kolommen er zijn. Gaat de bezoeker met de toetsen naar een andere kolom, dan leest de schermlezer de kop van die kolom voor, en daarna de inhoud van de cel.

Dat lukt alleen als de schermlezer weet welke cellen koppen zijn. Een vette rij bovenaan is voor hem gewone tekst. Zonder kopcellen hoort de bezoeker alleen losse getallen, en moet hij zelf onthouden in welke kolom hij staat.

## Wat WCAG vraagt

Het criterium is **succescriterium 1.3.1 Informatie en relaties**, niveau A. Dat kwam ook voorbij in het hoofdstuk over koppen en lijsten. De Engelse tekst van WCAG 2.2:

<blockquote lang="en">
<p>Information, structure, and relationships conveyed through presentation can be programmatically determined or are available in text.</p>
</blockquote>

Bij een tabel zit de relatie tussen een cel en de koppen erboven en ernaast. Die relatie moet ook voor software te volgen zijn. Wat eruitziet als een tabel, moet dus een tabel zijn, en wat eruitziet als een kop van een kolom, moet als kopcel zijn ingesteld.

Voor de tekst in een kopcel geldt ook **succescriterium 2.4.6 Koppen en labels**, niveau AA. Een kopcel zegt wat er in de kolom of rij staat.

## Eerst de vraag: heb je een tabel nodig?

Een tabel is voor gegevens die je in twee richtingen leest: per rij en per kolom. Tarieven per leeftijd en per soort abonnement. Openingstijden per dag en per locatie.

Heb je maar één soort gegevens onder elkaar, dan is een lijst beter. Een rijtje documenten die je moet meenemen, is een lijst en geen tabel met één kolom.

Gebruik een tabel ook niet om tekst of afbeeldingen naast elkaar te zetten. Wij keuren zo'n tabel niet af, tenzij een schermlezer de inhoud daardoor in de verkeerde volgorde voorleest. Toch is het beter om het niet te doen. Naast elkaar zetten regelt de vormgeving van de website. Vraag de beheerder om een blok dat daarvoor bedoeld is.

## Zo maak je een goede tabel

### Maak de tabel met de tabelknop

Zet een tabel nooit in elkaar met spaties of tabs. Op het scherm staan de kolommen dan netjes onder elkaar, maar voor de schermlezer zijn het regels tekst met witruimte. Gebruik de knop voor een tabel in de werkbalk van je tekstbewerker.

Plak je een tabel uit Word of Excel, controleer dan of er in je CMS een echte tabel van is gemaakt. Soms wordt het een afbeelding of losse tekst.

### Stel de kopcellen in

Dit is de stap die het vaakst wordt overgeslagen. Een kopcel maak je niet met de knop voor vet. Je stelt hem in bij de eigenschappen van de tabel, de rij of de cel. In veel tekstbewerkers heet dat "koprij", "kopsectie", "rij met kolomkoppen" of "celtype: kop".

<div class="academy-example">
<div class="academy-example__header">Voorbeeld: tarieven van het zwembad</div>
<div class="academy-example__bad">
<p class="academy-example__label">Fout</p>

Je maakt een tabel met de kolommen "Leeftijd", "Losse kaart" en "Abonnement". De bovenste rij maak je vet.

De bezoeker gaat naar de cel "€ 45". De schermlezer zegt alleen "€ 45". Of dat een losse kaart is of een abonnement, moet de bezoeker zelf onthouden.

</div>
<div class="academy-example__good">
<p class="academy-example__label">Goed</p>

Je maakt dezelfde tabel en stelt de bovenste rij in als koprij.

De schermlezer zegt bij die cel "Abonnement, € 45". De bezoeker weet direct wat het getal is.

</div>
</div>

### Ook de eerste kolom kan een kop zijn

Bij tarieven per leeftijd is de leeftijd in de eerste kolom ook een kop. Die zegt bij welke rij een prijs hoort. Stel ook die kolom in als kop, als je tekstbewerker dat kan.

Kan je systeem alleen een koprij instellen en geen kopkolom? Meld het bij de beheerder van de website. Bij een tabel met maar twee kolommen keuren wij een ontbrekende kopkolom niet af, want daar is de relatie tussen de twee cellen in een rij duidelijk.

### Schrijf in elke kopcel wat erin staat

Soms is een kopcel leeg, zoals de cel linksboven, of staat er alleen een pijltje of een icoon in. Wie met een schermlezer door de tabel gaat, hoort dan bij de cellen eronder geen kop. Schrijf in elke kopcel een woord dat de kolom of rij beschrijft, zoals "Leeftijd" of "Dag". Dit valt onder 2.4.6.

### Houd de tabel eenvoudig

Samengevoegde cellen en een tweede rij met koppen halverwege de tabel maken het voor een schermlezer moeilijk om de juiste kop bij een cel te vinden. In een tekstbewerker kun je dat meestal niet goed instellen. Maak dan liever twee kleinere tabellen, elk met een kop erboven.

Zet ook geen lege rijen of kolommen in de tabel voor witruimte. De schermlezer leest die als lege cellen voor.

### Geef de tabel een kop of bijschrift

Zet boven de tabel een kop die zegt waar de tabel over gaat, of gebruik het veld voor een bijschrift als je tekstbewerker dat heeft. Dat is geen eis, maar de bezoeker weet dan wat hij gaat horen voordat hij de tabel in gaat.

### Geen tabel als afbeelding

Een schermafbeelding van een tabel, bijvoorbeeld uit een spreadsheet, is voor een schermlezer één afbeelding. Wie inzoomt, ziet de letters wazig worden. Zet de gegevens als echte tabel op de pagina. Over tekst in afbeeldingen gaat ook het hoofdstuk over afbeeldingen en alt-tekst.

### Wat jij in handen hebt, en wat niet

Jij gaat over de tabellen die je zelf in het tekstveld zet. Een tabel die de website zelf maakt, zoals een overzicht met zoekresultaten of een rooster dat uit een systeem komt, zit in het ontwerp van de website. Die hoort bij het werk van de developers. Zie je daar een fout, meld het dan.

{{< academy-cms niveau="2" >}}
1. Beslis eerst of je een tabel nodig hebt. Lees je de gegevens alleen van boven naar beneden, maak dan een lijst.
2. Klik op de knop voor een tabel en kies het aantal rijen en kolommen.
3. Typ in de bovenste rij de koppen van de kolommen, en in de eerste kolom de koppen van de rijen als je die hebt.
4. Open de eigenschappen van de tabel of de rij en stel de bovenste rij in als koprij. Kan het, stel dan ook de eerste kolom in als kop.
5. Vul in elke kopcel een woord in. Laat geen kopcel leeg.
6. Voeg geen cellen samen. Heb je dat nodig, maak dan twee tabellen.
7. Zet een kop boven de tabel, of vul het bijschrift in.
{{< /academy-cms >}}

{{< academy-controle niveau="2" >}}
Je hebt hiervoor alleen je browser nodig.

1. Klik in de tekstbewerker in een cel van de bovenste rij en open de eigenschappen. Staat de rij ingesteld als koprij? Een vette rij zonder die instelling is geen kop.
2. Probeer op de gepubliceerde pagina de tekst in de tabel te selecteren. Lukt dat niet, dan is het een afbeelding.
3. Kijk of er kopcellen leeg zijn, ook die linksboven.
4. Kijk of er samengevoegde cellen of lege rijen in de tabel staan.
5. Gebruik de [WCAG Radar](/tools/wcag-radar/) van Proper Access op de gepubliceerde pagina. Zet de check "Tabellen" aan. Die markeert tabellen zonder kopcellen of bijschrift.
{{< /academy-controle >}}

## Veelgemaakte fouten

- **Een vette bovenste rij in plaats van een koprij.** In onze rapporten heet die bevinding meestal "Gegevenstabel heeft geen kopcellen in de code".
- **Een tabel zonder kopkolom**, terwijl de eerste kolom de rijen benoemt en de tabel meer dan twee kolommen heeft.
- **Een lege kopcel**, of een kopcel met alleen een icoon.
- **Een tabel van spaties of tabs**, of een tabel als afbeelding.
- **Samengevoegde cellen of een tweede koprij halverwege**, zodat de schermlezer de verkeerde kop bij een cel voorleest.
- **Een tabel om tekst of afbeeldingen naast elkaar te zetten.**

## WCAG-succescriteria

| Succescriterium | Niveau | Toelichting |
|---|---|---|
| **1.3.1** Informatie en relaties | A | Een tabel is als tabel gemaakt, en de koppen zijn als kopcellen ingesteld |
| **2.4.6** Koppen en labels | AA | Een kopcel beschrijft wat er in de kolom of rij staat |

## Verder lezen

- [Tabellen in WCAG 1.3.1](/blog/sc-1-3-1-tabellen/), over wat het criterium van een tabel vraagt
- [Maattabel als screenshot](/blog/webshop-maattabel-screenshot/), het voorbeeld van een tabel als afbeelding in een webshop
- [Tabel met knoppen om in de kolommen te sorteren](/blog/tabel-met-knoppen-om-in-de-kolommen-te-sorteren/), voor wie wil weten wat de developers met een tabel doen

---

## Quiz

<div class="academy-quiz" id="quiz-tabellen-in-het-cms">

<fieldset class="academy-quiz__question" data-question="1">
<legend class="academy-quiz__q-text"><strong>Vraag 1.</strong> Je maakt een tabel met tarieven. De bovenste rij met "Leeftijd", "Losse kaart" en "Abonnement" maak je vet. Is de tabel zo goed?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q1" value="a" />
<span>Ja, vet is genoeg om een kop aan te geven</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="b" />
<span>Nee, de bovenste rij moet in de eigenschappen van de tabel als koprij zijn ingesteld</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="c" />
<span>Nee, de bovenste rij moet ook groter</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q1" value="d" />
<span>Ja, als de rij een andere achtergrondkleur heeft</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. Vet verandert alleen hoe de tekst eruitziet. Een koprij zorgt dat de schermlezer bij elke cel de kop van de kolom voorleest.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Vet, groter en een achtergrondkleur zijn voor de schermlezer gewone tekst. Stel de rij in als koprij.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="2">
<legend class="academy-quiz__q-text"><strong>Vraag 2.</strong> Je wilt laten zien welke documenten iemand moet meenemen naar de balie: een paspoort, een pasfoto en een formulier. Wat kies je?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q2" value="a" />
<span>Een tabel met één kolom</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="b" />
<span>Een opsomming met de knop voor een lijst</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="c" />
<span>Drie regels met tabs ervoor</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q2" value="d" />
<span>Een schermafbeelding van een lijst uit Word</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Goed. Je leest de gegevens alleen van boven naar beneden. Daar is een lijst voor.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Een tabel is voor gegevens die je per rij en per kolom leest. Drie dingen onder elkaar zijn een lijst.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="3">
<legend class="academy-quiz__q-text"><strong>Vraag 3.</strong> In de cel linksboven van je tabel staat niets. Wat doe je?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q3" value="a" />
<span>Niets, een lege cel linksboven hoort zo</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="b" />
<span>Een streepje erin zetten</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="c" />
<span>Een woord erin zetten dat de eerste kolom beschrijft, zoals "Leeftijd"</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q3" value="d" />
<span>De hele bovenste rij weghalen</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="c" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. Dan hoort de bezoeker ook bij de eerste kolom een kop.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is c. Een lege kopcel geeft de cellen eronder geen kop. Een streepje leest de schermlezer voor, maar het zegt niets.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="4">
<legend class="academy-quiz__q-text"><strong>Vraag 4.</strong> Je tabel heeft halverwege een tweede rij met koppen, voor een andere locatie. Wat is de beste oplossing in het CMS?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q4" value="a" />
<span>De tweede koprij vet maken</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="b" />
<span>Twee kleinere tabellen maken, elk met een kop erboven</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="c" />
<span>De cellen van de tweede koprij samenvoegen</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q4" value="d" />
<span>Een lege rij boven de tweede koprij zetten</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Goed. Twee eenvoudige tabellen kun je in elke tekstbewerker goed instellen, en de schermlezer leest bij elke cel de juiste kop voor.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Een koprij halverwege kun je in een tekstbewerker meestal niet goed instellen. Samengevoegde cellen en lege rijen maken het erger.</p>
</div>
</div>
</fieldset>

<fieldset class="academy-quiz__question" data-question="5">
<legend class="academy-quiz__q-text"><strong>Vraag 5.</strong> De tabel met zoekresultaten op de website heeft geen kopcellen. Wie lost dat op?</legend>
<div class="academy-quiz__options">
<label class="academy-quiz__option">
<input type="radio" name="q5" value="a" />
<span>De webredactie, in de tekstbewerker</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="b" />
<span>De developers, want de website maakt die tabel zelf</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="c" />
<span>Niemand, zoekresultaten vallen buiten WCAG</span>
</label>
<label class="academy-quiz__option">
<input type="radio" name="q5" value="d" />
<span>De auditor</span>
</label>
</div>
<div class="academy-quiz__feedback" data-correct="b" hidden>
<div class="academy-quiz__feedback--correct" hidden>
<p>Klopt. Een tabel die de website zelf opbouwt, zit in het ontwerp. Meld het bij de developers.</p>
</div>
<div class="academy-quiz__feedback--incorrect" hidden>
<p>Het antwoord is b. Bij de tabel met zoekresultaten kun je in de tekstbewerker niet. Meld het bij de developers en zorg voor de tabellen in je eigen tekst.</p>
</div>
</div>
</fieldset>

</div>
