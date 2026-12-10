# Engelse artikelen voor beslissers

Plan van 10 december 2026. Doel: de Engelse blog krijgt artikelen over de Nederlandse regels,
zodat het blok "Web accessibility in the Netherlands: what you need to know" op de Engelse
homepage geen developer-artikelen meer toont, en zodat we gevonden worden op
"web accessibility in the Netherlands".

## De lezer

Een beslisser bij een commercieel bedrijf dat in Nederland verkoopt via een website of app:
directeur, eigenaar, head of e-commerce, productmanager of compliance officer. Vaak een
buitenlands bedrijf dat de Nederlandse markt op wil (zie de regels voor Engelse content in
`~/.claude/proper-access-merk.md`). Deze lezer:

- kent de Nederlandse instanties niet, dus elke naam (ACM, AFM, ILT) krijgt uitleg;
- wil weten wat het risico is, wat het kost, hoe lang het duurt en wanneer het af is;
- leest geen code. Codevoorbeelden horen in de artikelen voor developers, niet hier.

Softwareleveranciers aan de overheid staan bewust buiten dit plan. Die vallen onder een
eigen pagina (`/en/software-suppliers-dutch-government/`). Vraag aan Julia: horen ze nog bij
de Engelse doelgroep?

## Afspraken voor elk artikel

- Feiten over wet, toezicht en norm komen uit de skill `proper-access-vakinhoud`, niet uit
  bestaande pagina's op de site en niet uit de Nederlandse artikelen.
- Staat een feit niet in de skill, dan zoeken we de bron op (wettekst, pagina van de
  toezichthouder) en zetten het daarna in de skill. Lukt dat niet, dan laten we het weg.
- Elk artikel gaat langs `/gerard` voordat het live gaat.
- Engelse schrijfregels: geen em-dashes, geen "honest", geen "compliance" (merkbestand).
- Zoekwoord "web accessibility in the Netherlands" in de titel of de eerste alinea van de
  artikelen 1 tot en met 3; in de rest waar het natuurlijk past.
- Nieuwe Engelse categorie nodig, bijvoorbeeld `dutch-rules`. Bestaat nu niet; de huidige
  Engelse categorieën zijn `achtergrond_wcag`, `ai-and-wcag` en `wcag-explained`.
- Elk artikel linkt naar de passende pagina: `/en/european-accessibility-act/`,
  `/en/eaa-acm-e-commerce/`, `/en/eaa-afm-financial-services/`,
  `/en/eaa-ilt-passenger-transport/`, `/en/accessibility-audit/` of `/en/mini-audit/`.

## Artikelen

Gesorteerd op volgorde van schrijven. Per artikel: de vraag van de lezer, wat erin komt, en
wat we eerst nog moeten nazoeken.

### 1. How web accessibility works in the Netherlands

Vraag: welke regels gelden hier, en voor wie?

- Twee regimes: het BDTO voor overheid en publiekrechtelijke instellingen, de EAA voor
  bedrijven. Welke geldt hangt af van wat de organisatie is, niet van wat ze verkoopt.
- De EAA geldt sinds 28 juni 2025. Overgangsregel tot 28 juni 2030 voor diensten met
  producten die er al waren.
- De norm: EN 301 549, nu V3.2.1 met WCAG 2.1 A en AA. V4.1.1 met WCAG 2.2 is verschenen
  maar nog niet aangewezen. Stand vóór publicatie opnieuw nakijken (de skill noemt de week
  van 16 december 2026).
- Toezicht verdeeld over zes toezichthouders, met een korte tabel en een link naar
  artikel 3.

Dit is het hoofdartikel. Alle andere artikelen linken ernaar.

### 2. Does the European Accessibility Act apply to your company?

Vraag: moeten wij iets doen?

- Welke diensten eronder vallen: webshops en apps, bankdiensten, elektronische communicatie,
  personenvervoer, e-books, toegang tot audiovisuele media.
- Micro-ondernemingen: minder dan 10 werknemers én een jaaromzet of balanstotaal van hoogstens
  2 miljoen euro. Zeggen dat de ACM het balanstotaal weglaat. Vrijstelling alleen voor
  diensten. Geen oordeel geven over iemands eigen cijfers.
- Nazoeken: geldt de EAA voor een bedrijf buiten de EU of buiten Nederland dat aan Nederlandse
  consumenten verkoopt? Staat niet in de skill. Dit is waarschijnlijk de eerste vraag van een
  buitenlandse lezer.

### 3. Who enforces accessibility in the Netherlands?

Vraag: met welke toezichthouder krijgen wij te maken, en wat doet die?

- De zes toezichthouders met hun terrein (tabel uit de skill).
- Uitgebreid over de ACM, met wat we op 25 juni 2026 op de Dag van Digitale Toegankelijkheid
  hoorden: tien volledige onderzoeken volgens WCAG-EM, een bedrijfsbezoek met de CEO aan
  tafel, ruim honderd bedrijven waarbij één functie is getoetst, drie maanden om te
  herstellen en daarna een hertest, en het hele afrekenproces getoetst.
- Geen getallen die we niet hebben: geen percentage webshops, geen boetebedrag.

### 4. Fines and other sanctions under the EAA in the Netherlands

Vraag: wat gebeurt er als we niet voldoen, en wat kost dat?

- Alles hier moet nog worden nagezocht. De skill heeft geen boetebedragen. De Engelse
  EAA-pagina zegt nu dat de ACM en de AFM geen bedragen publiceren.
- Bronnen om te lezen: de Implementatiewet toegankelijkheidsvoorschriften producten en
  diensten (Staatsblad 2024, 87) en de wetten die zij wijzigt, op welke bevoegdheden
  (last onder dwangsom, bestuurlijke boete) de ACM en de AFM daarmee krijgen, en de
  maximumbedragen in die wetten.
- Daarnaast wat we wel weten: de aanpak van de ACM in 2026 (drie maanden, hertest).
- Schrijven pas als de bronnen er zijn. Dit is een veelgezochte vraag, dus het artikel moet
  wel komen.

### 5. What "meeting the law" means for your website or app

Vraag: wanneer zijn we klaar?

- De EAA vraagt een toegankelijk product, geen audit. Een audit is de manier om te weten
  waar je staat.
- EN 301 549 gaat verder dan de website: ook documentatie en klantenservice. Voorbeeld uit de
  skill: een klantenservice die alleen telefonisch bereikbaar is.
- WCAG 2.1 is de wettelijke ondergrens, wij toetsen aan 2.2 en waarom dat zinvol is nu V4.1.1
  eraan komt.
- Informatie over de toegankelijkheid publiceer je op een aparte pagina op je website. Dat is
  iets anders dan de Nederlandse toegankelijkheidsverklaring in het Register (BDTO).
- Nazoeken: wat er precies op die pagina moet staan (bijlage V van de richtlijn).

### 6. A practical plan: from first audit to closed file

Vraag: hoe pakken we dit aan, en hoe lang duurt het?

- Stappen: bepalen wat er onder valt, een audit of eerst een mini-audit, prioriteren,
  herstellen, de hercontrole binnen 12 weken (bij de auditprijs inbegrepen), de pagina met
  toegankelijkheidsinformatie, en toegankelijk blijven bij nieuwe releases.
- Wie in het bedrijf wat doet: development, content, design, en wie eigenaar is.
- Prijzen alleen via `{{< feit >}}`.

### 7. Reporting to your regulator: what the law asks

Vraag: moeten wij zelf melden dat we niet voldoen?

- Nazoeken vóór het schrijven. De Engelse homepage zegt: melden binnen een week bij
  kritieke en ernstige problemen, binnen een maand bij de rest, "ACM and AFM". De Engelse
  EAA-pagina zegt hetzelfde, maar alleen voor de AFM. Dat staat niet in de skill en de twee
  pagina's spreken elkaar tegen. Bron opzoeken en daarna beide pagina's gelijktrekken.
- Onevenredige last en fundamentele wijziging: vastleggen, onderbouwen, elke vijf jaar
  opnieuw, de toezichthouder mag het opvragen.

### 8. Testing in-house or hiring an auditor?

Vraag: kunnen we het zelf?

- Zelf testen mag. Het argument om het uit te besteden gaat over risico: wie een eigen
  oordeel laat zien aan een toezichthouder, verdedigt dat oordeel zelf.
- Wat een scan vindt en wat niet: ongeveer 30% van de succescriteria, als schatting uit het
  vakgebied en niet als meting van ons.
- Sluit aan op het blok "Self-assessment is too big a risk" op de homepage.

### 9. What an accessibility audit costs in the Netherlands

Vraag: wat moeten we begroten?

- Prijzen via `{{< feit >}}`: audit eenvoudig, gemiddeld, complex, webshop, app per platform,
  mini-audit.
- Waarom prijzen uiteenlopen: de uren en hoe ver het rapport gaat.
- Geen uitspraken over prijzen van andere bureaus.

### 10. Third-party parts of your website: payment pages, chat and cookie banners

Vraag: zijn wij verantwoordelijk voor wat een leverancier bouwt?

- Wat we weten: de betaalpagina van de bank of betaalprovider hoort bij onze scope.
- Nazoeken: wat de wet zegt over de verantwoordelijkheid voor onderdelen van derden.

### 11. Why overlay tools do not make your website accessible

Vraag: kunnen we het niet met een plug-in oplossen?

- Bestaat in het Nederlands. Opnieuw schrijven voor deze lezer, met bronnen bij elke claim.

## Daarna op de homepage

Zodra artikelen 1 tot en met 3 live staan: het blok op de Engelse homepage alleen de nieuwe
categorie laten tonen, of de developer-artikelen `homepage_exclude: true` geven. Nu toont het
de vier nieuwste Engelse artikelen, en dat zijn NVDA, het auditrapport, accessible names
en ARIA.
