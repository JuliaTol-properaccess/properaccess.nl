---
title: "Pijltjestoetsen in een component: roving tabindex en wanneer je het gebruikt"
date: 2026-06-01
slug: "pijltjestoetsen-en-roving-tabindex"
categories:
  - "toetsenbord-en-focus"
  - "html-en-aria"
doelgroepen:
  - "developer"
tags:
  - "wcag"
  - "2-1-1"
  - "2-4-3"
  - "aria"
  - "tabvolgorde"
description: "Navigeren met pijltjestoetsen werkt pas met roving tabindex: één item met tabindex=\"0\", de rest op -1. En alleen bij rollen waar gebruikers pijltjes verwachten."
meta_description: "Pijltjestoetsen in tabbladen, menu's en toolbars: zo werkt roving tabindex, wat er misgaat zonder tabindex=\"-1\" en bij welke rollen je het wel en niet gebruikt."
keywords:
  - roving tabindex
  - tabindex -1
  - pijltjestoetsen navigatie
  - toetsenbordnavigatie component
  - aria tablist toetsenbord
  - composite widget
---

Een keydown-listener die bij `ArrowRight` de focus naar het volgende item zet, is zo geschreven. Toch gaat het daarna nog mis. Twee dingen bepalen of het werkt: welke items in de tabvolgorde staan, en of de gebruiker weet dat de pijltjes iets doen.

Dit artikel is voor ontwikkelaars. Het voorbeeld gebruikt tabbladen, maar hetzelfde geldt voor een toolbar, een listbox of een menubar.

## Eén Tab-stop per component

Bij een component met pijltjesnavigatie gaat de Tab-toets naar de component toe en ook weer eruit. Binnen de component gebruik je de pijltjes. Een rij van 4 tabbladen kost dan één druk op Tab in plaats van 4.

Daarvoor moeten de items die niet actief zijn uit de tabvolgorde. Dat doe je met `tabindex="-1"`. Een element met die waarde slaat de browser over bij Tab, maar je script kan er wel met `.focus()` naartoe.

## Zo werkt roving tabindex

De techniek heet roving tabindex. De regels:

- Het actieve item krijgt `tabindex="0"`. Dat is de ene Tab-stop.
- Alle andere items krijgen `tabindex="-1"`.
- Drukt iemand op een pijltje, dan krijgt het oude item `-1` en het nieuwe item `0`. Daarna zet je de focus op het nieuwe item.

Gaat iemand met Tab de component uit en later weer terug, dan komt de focus op het item waar hij was gebleven.

```html
<div role="tablist" aria-label="Productinformatie">
  <button role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1" tabindex="0">Beschrijving</button>
  <button role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" tabindex="-1">Specificaties</button>
  <button role="tab" id="tab-3" aria-selected="false" aria-controls="panel-3" tabindex="-1">Reviews</button>
</div>
<div role="tabpanel" id="panel-1" aria-labelledby="tab-1">Wollen trui met ronde hals.</div>
<div role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden>100% merinowol, maat S tot en met XL.</div>
<div role="tabpanel" id="panel-3" aria-labelledby="tab-3" hidden>Nog geen reviews.</div>
```

```js
const tablist = document.querySelector('[role="tablist"]');
const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

function moveFocus(from, to) {
  tabs[from].setAttribute("tabindex", "-1");
  tabs[from].setAttribute("aria-selected", "false");
  document.getElementById(tabs[from].getAttribute("aria-controls")).hidden = true;
  tabs[to].setAttribute("tabindex", "0");
  tabs[to].setAttribute("aria-selected", "true");
  document.getElementById(tabs[to].getAttribute("aria-controls")).hidden = false;
  tabs[to].focus();
}

tablist.addEventListener("keydown", (event) => {
  const current = tabs.indexOf(document.activeElement);
  if (current === -1) return;

  let next;
  if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
  if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = tabs.length - 1;
  if (next === undefined) return;

  event.preventDefault();
  moveFocus(current, next);
});
```

In dit voorbeeld opent een tabblad zodra het de focus krijgt. Dat raden de [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) aan. Wil je dat iemand eerst op Enter of Spatie drukt, dan beschrijft de APG die variant ook. Let er dan op dat de focus bij terugkomst op het geopende tabblad komt.

## Wat er misgaat als de tabindex niet klopt

**Alle items staan nog in de tabvolgorde.** Iemand drukt op Tab en komt langs elk tabblad. De pijltjes werken ook, maar de component kost nu net zoveel toetsaanslagen als zonder script. Bij een toolbar met 12 knoppen merk je dat meteen.

**De items staan op `-1`, maar het script werkt niet goed.** Een fout in de listener, of een item dat later via JavaScript is toegevoegd en niet in de lijst `tabs` staat. Dat item is dan met geen enkele toets te bereiken. Is een functie alleen met de muis te bedienen, dan voldoet de pagina niet aan [succescriterium 2.1.1 Toetsenbord](/blog/sc-2-1-1-wat-betekent-toetsenbord-toegankelijk/).

**Geen enkel item heeft `tabindex="0"`.** Dan slaat Tab de hele component over.

## Alleen bij rollen waar gebruikers pijltjes verwachten

Pijltjesnavigatie hoort bij de componenten waarvoor de ARIA Authoring Practices pijltjestoetsen beschrijven. Dit zijn de rollen die je het vaakst tegenkomt:

- `tablist` met `tab`
- `toolbar`
- `listbox` met `option`
- `menu` en `menubar` met `menuitem`
- `radiogroup` met `radio`
- `tree` en `grid`

Een schermlezer noemt de rol als de focus in de component komt. Hoort iemand "tab", dan weet die persoon dat de pijltjes naar de andere tabbladen gaan. Wie zelf geen schermlezer gebruikt, herkent een rij tabbladen of een toolbar aan hoe die eruitziet.

Bij een gewone groep met links of knoppen ontbreekt dat signaal. Zet je roving tabindex op de links in een `<nav>`, dan komt iemand met Tab op de eerste link en gaat daarna verder naar de inhoud van de pagina. De andere links zie je wel staan, maar je komt er met Tab niet bij. Niets vertelt je dat de pijltjes werken, dus die probeer je ook niet.

Voor de navigatie van een website gebruik je daarom gewone links in een lijst, die je allemaal met Tab bereikt. Heeft de navigatie submenu's, kijk dan naar het voorbeeld [Disclosure Navigation Menu](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) in de ARIA Authoring Practices. Daar openen knoppen een lijst links, en blijft Tab gewoon werken.

Twee gevallen waarin je geen script nodig hebt:

- **Radioknoppen.** Native `<input type="radio">` met dezelfde `name` doet dit al. De browser zet alleen de gekozen knop in de tabvolgorde en laat je met de pijltjes kiezen.
- **Een `<select>`.** Ook daar regelt de browser de pijltjes zelf.

## Het alternatief: aria-activedescendant

Er is een tweede techniek. De focus blijft op de container, bijvoorbeeld een `listbox`, en met `aria-activedescendant` geef je aan welk item actief is. Dit gebruik je bij een combobox, waar de focus in het tekstveld moet blijven terwijl iemand door de suggesties gaat. Voor tabbladen en toolbars is roving tabindex eenvoudiger, omdat de browser de focus dan zelf zichtbaar maakt.

## Zo test je het

1. Druk op Tab tot je bij de component bent. Je moet er met één druk in komen.
2. Druk nog een keer op Tab. De focus moet de component uit gaan, naar het volgende element na de component.
3. Ga terug met Shift+Tab en gebruik de pijltjes. Elk item moet bereikbaar zijn, ook het eerste en het laatste.
4. Ga met Tab de component uit en weer in. Bij tabbladen moet de focus op het geopende tabblad komen.
5. Zet een schermlezer aan en controleer of de rol wordt voorgelezen. Hoor je alleen "link" of "knop", dan weet een gebruiker niet dat de pijltjes werken.

Hoe je de focusvolgorde van een hele pagina test, lees je in [Hoe test ik focusvolgorde?](/blog/hoe-test-ik-focusvolgorde/). Over rollen en wanneer je ze nodig hebt gaat het artikel over [ARIA-rollen en -attributen](/blog/aria-rollen-en-attributen/).
