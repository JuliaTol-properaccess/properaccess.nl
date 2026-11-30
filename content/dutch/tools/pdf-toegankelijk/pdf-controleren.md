---
title: "Een PDF controleren op toegankelijkheid"
meta_title: "PDF controleren op toegankelijkheid, gratis | Proper Access"
description: "Controleer gratis en zonder account of je PDF tags, een titel, een taal, tekstalternatieven en kopcellen heeft. Met de volledige lijst van wat de PDF-tool van Proper Access controleert."
weight: 2
---

De [PDF-tool van Proper Access](/tools/pdf-toegankelijk/) controleert de codelaag van je PDF: de
laag die een schermlezer voorleest. Op
[pdf.properaccess.nl/controleren](https://pdf.properaccess.nl/controleren) doe je dat gratis en
zonder account, voor een PDF tot 10 MB. Je bestand is weg zodra de controle klaar is.

<figure class="pdftool-beeld">
  <img src="/images/tools/pdf-toegankelijk/pdf-controleren-starten.png" width="1100" height="500" loading="lazy" alt="Het scherm Controleer je PDF, met een vak om een PDF te kiezen en de knop Controleer dit document.">
  <figcaption>Je kiest een PDF en klikt op Controleer dit document.</figcaption>
</figure>

## Wat de PDF-tool controleert

De controle kijkt naar 51 punten die iemand met hulpsoftware merkt. Hieronder staat per onderwerp
de melding die je krijgt als de controle het punt vindt. Bij elk onderwerp lees je in de kennisbank
hoe het hoort en hoe je het oplost.

<figure class="pdftool-beeld">
  <img src="/images/tools/pdf-toegankelijk/pdf-controleren-uitslag.png" width="1100" height="990" loading="lazy" alt="De uitslag van een controle: bovenaan het aantal fouten, punten om te controleren en aanbevelingen. Daaronder het filter op afgekeurd en aanbevelingen, en het eerste punt: er is geen documenttitel.">
  <figcaption>Zo ziet de uitslag eruit, voor een voorbeeld-PDF die we zelf maakten.</figcaption>
</figure>

### [Tags](/tools/pdf-toegankelijk/kennisbank/tags/)

- Het document heeft geen tagstructuur.
- Het document heeft tags en staat niet als getagd gemarkeerd.
- Een pagina staat niet in de tagstructuur.
- Op een pagina is alles als sierwerk gemarkeerd. Kijk na of daar tekst staat die een lezer moet horen.
- Er staat tekst buiten de tagstructuur.
- Er staat geen tekst in het document, alleen afbeeldingen. Waarschijnlijk is het gescand zonder tekstherkenning.

### [Titel](/tools/pdf-toegankelijk/kennisbank/titel/)

- Er is geen documenttitel.
- De documenttitel wordt niet getoond, want de instelling daarvoor staat uit.
- De documenttitel beschrijft waarschijnlijk niet wat erin staat.

### [Taal](/tools/pdf-toegankelijk/kennisbank/taal/)

- Er is geen taal ingesteld.
- De ingestelde taal is geen geldige taalcode.
- De ingestelde taal lijkt niet te kloppen met de taal van de tekst.
- De taal van het document klopt, maar de meeste tekst staat gemarkeerd als een andere taal, terwijl die tekst in de taal van het document is.

### [Koppen](/tools/pdf-toegankelijk/kennisbank/koppen/)

- Geen enkele tekst is als kop gemarkeerd, terwijl er tekst staat die eruitziet als een kop.
- Onder een kop staat geen inhoud.
- Een tekst is als kop gemarkeerd, maar er staat niets in.
- De documenttitel staat als kop van het hoogste niveau.
- De documenttitel staat als kop van het hoogste niveau. Een gewone alinea past er beter bij.
- De documenttitel staat als kop van het hoogste niveau, terwijl deze versie van PDF een eigen tag voor de titel heeft.
- Direct na de documenttitel staat nog een kop van het hoogste niveau.
- Er staat tekst die eruitziet als een kop, maar als gewone alinea is getagd.
- Een kop is over twee koptags verdeeld.
- Er staat een hele alinea in een koptag.

### [Lijsten](/tools/pdf-toegankelijk/kennisbank/lijsten/)

- In een lijst staat de tekst van een punt niet in het lijstpunt zelf.
- Een lijst heeft geen punten.
- Een opsomming is niet als lijst gemarkeerd.
- Een lijst is als meer lijsten getagd.

### [Tabellen](/tools/pdf-toegankelijk/kennisbank/tabellen/)

- Een tabel heeft geen kopcellen.
- Een tabel bestaat uit één cel, en die cel is een kopcel.
- Een tabel heeft samengevoegde cellen of kopcellen in rijen en kolommen, of een cel staat op het blad onder een andere kop dan in de tags. Kijk na of elke cel bij de goede kop hoort.
- Een tabel lijkt alleen voor de opmaak te dienen: de cellen bevatten lopende tekst en de tabel heeft geen kopcellen.
- Een tabel heeft kopcellen boven en links, en niet elke kopcel zegt of hij bij zijn kolom of bij zijn rij hoort.

### [Afbeeldingen](/tools/pdf-toegankelijk/kennisbank/afbeeldingen/)

- Een afbeelding heeft geen tekstalternatief.
- Het tekstalternatief van een afbeelding lijkt door een programma ingevuld.
- Het tekstalternatief van een afbeelding noemt alleen de soort afbeelding, of is een bestandsnaam of webadres.
- Een afbeelding staat op de pagina en niet in de tagstructuur.

### [Tekst en leesvolgorde](/tools/pdf-toegankelijk/kennisbank/tekst/)

- Een afbeelding staat aan het eind van de leesvolgorde, los van de pagina waar hij staat.
- Een woord staat met spaties tussen de letters.
- Een instructie lijkt te verwijzen naar iets wat je moet kunnen zien.
- Er staan lege alinea's achter elkaar in de tagstructuur.
- Een zin loopt door over twee alinea's.
- Het document heeft invulvelden, en tekst kopiëren staat uit.

### [Navigatie en links](/tools/pdf-toegankelijk/kennisbank/navigatie/)

- Het document heeft geen bladwijzers.
- Een link staat niet in de tagstructuur. Hulpsoftware kondigt hem dan niet aan als link.
- Op een pagina met links of invulvelden staat niet ingesteld dat de tabtoets de structuur volgt.
- Op een pagina met links of invulvelden staat niet ingesteld dat de tabtoets de structuur volgt. In het bestand staan ze wel in de volgorde van de structuur.
- Een link heeft geen naam waar een lezer iets aan heeft.
- Een link staat als twee losse links in de tagstructuur.

### [Kleur en contrast](/tools/pdf-toegankelijk/kennisbank/kleur/)

- Er staat waarschijnlijk een grafiek of kaart. Kijk na of de informatie ook zonder kleur te volgen is, en of het contrast voldoende is.

### [Invulbare formulieren](/tools/pdf-toegankelijk/kennisbank/formulieren/)

- Een invulveld of knop staat niet in de tagstructuur.
- Een invulveld of knop heeft geen bruikbare naam.

## Wat de controle niet doet

Bij een paar punten geeft de controle een vermoeden over de inhoud, zoals bij de titel en de taal.
Of de inhoud klopt, beoordeel je zelf:

- of een tekstalternatief beschrijft wat er op de afbeelding staat;
- of een kop op het goede niveau staat;
- of de leesvolgorde klopt;
- of de titel past bij wat er in het document staat;
- of een grafiek of kaart alleen op kleur werkt.

Het contrast van tekst meet de gratis controle wel: per tekstkleur, op de eerste 12 pagina's, met de
eis uit WCAG. Tekst in een afbeelding meet hij niet. In de tool met account stelt het scherm Kleur en
contrast een donkerdere of lichtere kleur voor.

Een gescande PDF zonder tekst meldt de controle wel. Tekstherkenning zit niet in de controle.

## Repareren

De controle verandert niets aan je bestand. De tool met account repareert de codelaag: tags, titel
en taal. Kopcellen zet hij als de opmaak het duidelijk laat zien, en anders wijs je ze zelf aan in
het tabelscherm. Hoe dat werkt, lees je op
[wat we controleren en hoe we repareren](/tools/pdf-toegankelijk/wat-we-controleren/). Heeft je PDF
helemaal geen tags, lees dan
[tags toevoegen aan een PDF](/tools/pdf-toegankelijk/kennisbank/tags-toevoegen-aan-een-pdf/). Hoe
onze tools zich verhouden tot andere PDF-tools, staat in
[de vergelijking op de hoofdpagina van de tool](/tools/pdf-toegankelijk/#wat-onze-tools-doen-naast-andere-pdf-tools).

{{< button label="Controleer je PDF" link="https://pdf.properaccess.nl/controleren" >}}
