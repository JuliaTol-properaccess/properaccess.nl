---
title: "Lijsten in een toegankelijke PDF"
date: 2026-12-18
slug: "lijsten-in-een-pdf"
categories:
  - "pdf"
tags:
  - "pdf"
  - "lijsten"
description: "Een lijst vertelt een schermlezer hoeveel punten er komen, zodat je erdoorheen kunt springen."
---

Een lijst vertelt een schermlezer hoeveel punten er komen, zodat je erdoorheen kunt springen.

**WCAG-succescriterium:** 1.3.1 Info en relaties (A)

## Zo hoort het

Een lijst in een PDF is een /L-tag met daarin /LI-items, en in elk item een /LBody met de tekst en soms een /Lbl met het opsommingsteken.

Klopt die opbouw, dan meldt een schermlezer "lijst met 7 items" en kun je erdoorheen springen. Klopt hij niet, dan hoor je 7 losse alinea's die met een streepje beginnen.

## Wat er vaak misgaat

- Een opsomming is niet als lijst gemarkeerd. De streepjes staan alleen als teken in de tekst.
- Een lijst zonder items: er staat een /L-tag zonder /LI erin.
- Niet alle items hebben een inhoudstag, dus het /LBody ontbreekt.

## Waar je het oplost

Maak een lijst met de lijstknop van het programma. Streepjes of bolletjes die je zelf typt, worden losse alinea's die met een streepje beginnen.
