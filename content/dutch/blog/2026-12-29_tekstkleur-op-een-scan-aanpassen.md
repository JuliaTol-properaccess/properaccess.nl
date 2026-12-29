---
title: "Kleur van tekst en lijnen op een gescande pagina aanpassen"
date: 2026-12-29
slug: "tekstkleur-op-een-scan-aanpassen"
categories:
  - "pdf"
tags:
  - "pdf"
  - "contrast"
  - "scan"
description: "Zo geef je letters, lijnen en pictogrammen op een gescande pagina een andere kleur, zodat ze het contrast van WCAG 1.4.3 of 1.4.11 halen, en wanneer dat niet werkt."
---

In een gescande pagina zijn de letters, lijnen en pictogrammen pixels. De editor van [onze PDF-tool](https://pdf.properaccess.nl/omzetten) kan ze daarom niet als tekst of als vorm een andere kleur geven. Haalt iets in een scan het contrast niet, dan geef je een kader aan en kies je een kleur voor wat daarin staat.

**WCAG-succescriteria:** 1.4.3 Contrast (minimum) (AA) en 1.4.11 Contrast van niet-tekstuele content (AA)

## Wanneer dit past

Het past bij tekst op een effen vlak, zoals witte letters op een lichtgroene balk. Alleen de letters veranderen. Het vlak en de achtergrond houden hun kleur.

De eis is 4,5 op 1. Lees meer in [wat WCAG 1.4.3 Contrast (minimum) betekent](/blog/sc-1-4-3-wat-betekent-contrast-minimum/). In een scan weet de tool de lettergrootte niet, dus de lagere eis voor grote tekst geldt hier niet.

Het past ook bij lijnen en pictogrammen die je nodig hebt om de inhoud te begrijpen, zoals de lijnen in een grafiek of een pijl in een schema. Daarvoor is de eis 3 op 1, uit WCAG 1.4.11 Contrast van niet-tekstuele content. Lees meer in [wat WCAG 1.4.11 Contrast van niet-tekstuele content betekent](/blog/sc-1-4-11-wat-betekent-contrast-ui/). Een scheidingslijn of een sierrand hoeft dat contrast niet te halen. Staat er tekst naast een pictogram die hetzelfde zegt, dan hoeft het pictogram dat contrast ook niet te halen.

Staat de tekst als echte tekst in de PDF, lees dan [Kleur en contrast in een toegankelijke PDF](/blog/kleur-en-contrast-in-een-pdf/).

## Een kader met een andere kleur maken

1.  Kies **Meer opties** in de werkbalk en dan **Kleur in een kader…**. Kies bij **Pagina** de pagina met de scan. Deze keuze staat alleen in het menu als het document een gescande pagina heeft.

    ![De editor met links de gescande pagina en rechts de regels. Het menu Meer opties is open en de keuze Kleur in een kader… heeft de focus.](/images/blog/tekstkleur-scan-menu-nl.webp)

2.  Kies bij **Wat krijgt een andere kleur?** voor **Tekst** of voor **Lijnen en pictogrammen**.

3.  Geef het kader aan. Sleep met de muis over de pagina, of vul bij **Kader in millimeters** de vier maten in: **Van links**, **Van boven**, **Breedte** en **Hoogte**. Je meet vanaf de linkerbovenhoek van de pagina.

    ![Het venster Kleur in een kader, pagina 1. Bij Wat krijgt een andere kleur? is Tekst gekozen. Op de voorbeeldscan staat een blauw kader net om de lichtgele letters Inschrijven kan tot 1 maart, binnen de lichtgroene balk.](/images/blog/tekstkleur-scan-kader-nl.webp)

4.  Kies bij **Kleur van de letters** of **Kleur van de lijnen en pictogrammen** het **Voorstel van de tool**, **Zwart**, **Wit** of **Eigen kleur**. Een eigen kleur typ je als hexcode, bijvoorbeeld #3A7D44.

    ![De velden onder Kader in millimeters: van links 20, van boven 47, breedte 170 en hoogte 21. Daaronder Kleur van de letters, met Voorstel van de tool (#403e00) gekozen.](/images/blog/tekstkleur-scan-kleur-nl.webp)

5.  Kijk bij **Voorbeeld van de kleur**. Daar staat het kader **Nu** naast het kader **Met de nieuwe kleur**, met het contrast eronder in tekst. Elke wijziging van de keuze, het kader of de kleur geeft een nieuw voorbeeld.

    ![Voorbeeld van de kleur. Links bij Nu lichtgele letters op lichtgroen, rechts bij Met de nieuwe kleur donkerbruine letters op hetzelfde groen. Daaronder: Contrast 1,7:1 wordt 4,8:1. Gewone tekst, eis 4,5:1: voldoet. Grote tekst, eis 3:1: voldoet. De kleur #403e00 haalt de eis van 4,5:1.](/images/blog/tekstkleur-scan-voorbeeld-nl.webp)

6.  Kies **Bewaren**. Het kader staat dan onder **Kaders op deze pagina**. Met **Weghalen** maak je het ongedaan.

De tool meet eerst de kleur van de letters op de scan. Hebben ze een kleur, zoals groen, dan houdt het voorstel die tint en maakt het de kleur donkerder of lichter tot het contrast genoeg is. Lukt dat niet, dan wordt het zwart of wit. Zijn de letters wit, grijs of zwart zonder tint, dan is het voorstel zwart of wit. Vindt de tool geen letters in het kader, dan doet hij geen voorstel. Ook bij lijnen en pictogrammen zoekt het voorstel een kleur die 4,5 op 1 haalt. Dan haalt ook tekst in die kleur de eis.

Op een scan kunnen witte letters een lichte tint van het vlak eromheen hebben. De tool ziet dan een kleur. Bij witte letters op een lichtgroene balk stelde de tool bijvoorbeeld donker grijsgroen voor (#3a3f39). Wil je zwart of wit, kies dan **Zwart** of **Wit**.

Haalt een gekozen kleur de eis niet, dan staat dat in het voorbeeld en weigert **Bewaren** de kleur met een melding. Bij tekst is de eis 4,5 op 1, bij lijnen en pictogrammen 3 op 1.

## Het kader tekenen

Bij tekst teken je het kader net rond de letters, binnen het gekleurde vlak. Raakt een letter de rand van het kader, dan krijgt ook die letter de nieuwe kleur. Een vorm die over een groot deel van de rand loopt, zoals papier of een tekstballon, blijft zoals hij is. Kijk in het voorbeeld of elke letter van kleur is veranderd.

Staat de tekst schuin in een vlak, dan kan een rechthoek deels buiten dat vlak uitkomen. Papier dat de rand van het kader raakt, blijft zoals het is. Kijk in het voorbeeld of alleen de letters van kleur zijn veranderd en of het vlak en het papier gelijk zijn gebleven. Is dat zo, dan kun je het kader bewaren. Zo niet, haal het kader weg en teken het kleiner.

Bij lijnen en pictogrammen teken je het kader met wat ruimte eromheen. Een gevuld pictogram dat helemaal binnen het kader ligt, krijgt de nieuwe kleur. Ligt het kader er strak omheen en raakt het pictogram de rand, dan ziet de tool het als een vlak en vindt hij geen pictogram.

Een dunne lijn die over de rand van het kader loopt, krijgt alleen binnen het kader de nieuwe kleur. Buiten het kader blijft de lijn zoals hij was. Trek het kader dus om de hele lijn. Een gekleurd vlak dat over de rand van het kader loopt, blijft zoals het is. Ligt er een gekleurd vlak in het kader, dan is het contrast in het voorbeeld gemeten tegen de achtergrond aan de rand van het kader, niet tegen dat vlak. Kijk daarom in het voorbeeld of de lijnen ook op het vlak goed te zien zijn.

## Tekst en lijnen in één kader

Bij lijnen en pictogrammen verandert alleen wat de kleur van de lijnen heeft. Zwarte tekst naast een lichtblauwe lijn blijft zwart. Tekst in dezelfde kleur als de lijnen krijgt de nieuwe kleur wel. Kies dan een kleur die 4,5 op 1 haalt, want dat is de eis voor tekst. Haalt de kleur dat niet, dan staat dat in het voorbeeld.

Staan er lijnen in twee kleuren in het kader, dan kiest de tool de kleur met het laagste contrast. De lijnen in de andere kleur blijven zoals ze zijn.

Heeft een grafiek een legenda, geef het symbool in de legenda en de lijnen in de grafiek dan dezelfde nieuwe kleur. Kies in beide kaders dezelfde **Eigen kleur**. Anders past de legenda niet meer bij de grafiek.

## Wanneer het niet werkt

- Tekst, lijnen of pictogrammen op een foto of een kleurverloop. De tool meldt dat de achtergrond niet effen is en verandert niets.
- Een kader voor tekst met papier eromheen en een groot gekleurd vlak in het midden. De tool weigert dat kader en verandert niets, want het vlak zou een andere kleur krijgen. Teken het kader kleiner, binnen het vlak.
- Een pagina met meer dan één beeld, of een beeld dat de tool niet kan lezen. De tool meldt dat er geen scan ligt en verandert niets.
- Een kader zonder letters. De tool meldt dat er geen letters zijn gevonden.
- Een kader voor lijnen zonder lijnen of pictogrammen, of met alleen een vlak dat de rand raakt. De tool meldt dat er geen lijnen of pictogrammen zijn gevonden.
- Een pagina die geen scan is. Bij tekst die als tekst in de PDF staat, past de tool de kleur per plek aan in de PDF met de originele opmaak. Wat niet lukte of niet te meten was, staat in het venster Exporteren.

## Wat je in de export ziet

In de PDF met de originele opmaak hebben de letters, lijnen of pictogrammen in het kader de nieuwe kleur. Het beeld van de scan zelf blijft zoals het was: de tool zet het herkleurde deel als los beeld over de scan. Die PDF kan de tool alleen maken als hij tekst in de scan heeft herkend, of als je een deel van de scan als afbeelding hebt aangewezen. Is dat niet zo, dan meldt het venster Exporteren dat deze PDF niet kan, en staat de nieuwe kleur in geen enkele export. Wijs het deel van de scan met de tekst, de lijnen of het pictogram aan als afbeelding, dan kan de PDF met de originele opmaak wel, en heeft die afbeelding in de HTML en in de PDF met een nieuwe opmaak ook de nieuwe kleur.

Kan de tool de PDF met de originele opmaak maken, dan noemt het venster Exporteren per kader het contrast voor en na, met een eigen blok voor kaders met lijnen en pictogrammen. Kreeg een kader geen nieuwe kleur, dan staat daar waarom.

{{< notice "info" >}}

**Goed om te weten**

De tool meet alleen de kaders die je aangeeft. Staat er elders in de scan tekst, een lijn of een pictogram met te weinig contrast, dan maak je daar ook een kader voor.

Dit lost alleen het contrast op. De letters blijven pixels, dus een schermlezer leest ze niet voor. Een grafiek of pictogram heeft daarnaast een tekstalternatief nodig, volgens WCAG 1.1.1. Hoe een gescande pagina tekst krijgt, lees je in [Tags in een toegankelijke PDF](/blog/tags-in-een-pdf/).

{{< /notice >}}
