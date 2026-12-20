---
# Alle home-formaten uit hugo.toml behalve Feiten: feiten.json bestaat alleen op de NL-site.
outputs: ["HTML", "RSS", "WebAppManifest", "SearchIndex", "LLMs", "LLMsFull"]
title: "Proper Access: digital accessibility that works"
meta_title: "Web accessibility in the Netherlands: audits by Proper Access"
date: 2026-01-24
description: "Web accessibility in the Netherlands: Proper Access audits websites and apps of companies that must meet the European Accessibility Act. You get a report your developers can act on right away."
keywords:
  - WCAG
  - European Accessibility Act
  - EAA
  - proper access
  - web accessibility
  - digital accessibility
slug: ""
url: "/english"
# Sinds 20-12-2026 dezelfde homepagina als NL (layouts/_default/homepage-e.en.html).
# homepage-en.html wordt niet meer gebruikt en gaat weg in stap 22 van het plan.
layout: "homepage-e"
header_minimaal: true
footer_groot: true
zonder_chatknop: true

faqs:
  - question: "What does an audit cost?"
    answer: "That depends on the size and the amount of interaction. A simple website starts at around {{< feit prijzen.audit.eenvoudig >}}, most websites land around {{< feit prijzen.audit.gemiddeld >}}, and a complex custom application is around {{< feit prijzen.audit.complex >}}. A webshop starts from around {{< feit prijzen.webshop.eenvoudig >}} because we test the full checkout, and an app costs {{< feit prijzen.app_per_platform >}} per platform. All prices exclude 21% VAT. You get a quote with the scope and the hours before we start."
  - question: "Do we have to fix everything right away?"
    answer: "No. We help you prioritise. For every finding we indicate how severe it is and how much effort the fix takes. That way you start with what has the most impact."
  - question: "What does the report look like?"
    answer: "Per page, per element. With screenshots, code examples and concrete solution directions. Take a look at our sample reports to see the difference."
  - question: "Do you work with our development team as well?"
    answer: "Yes. With our support bundle we can join your sprints, review code and answer questions. We adapt to the way you work."
  - question: "Are you independent?"
    answer: "Completely. We do not build websites, do not manage content and never audit our own work. Our own tool, the WCAG Radar, is a checker your team uses in the browser; it does not change your site. What you buy from us is a report your team can fix from."
  - question: "Do we have to comply with the EAA?"
    answer: "The [European Accessibility Act](/en/european-accessibility-act/) applies to companies offering covered services to consumers, for example webshops, banks and insurers, telecom and passenger transport. In the Netherlands the ACM, the AFM and the ILT enforce it for those sectors. Not sure whether you are in scope? Ask your lawyer for the legal answer, and ask us where your website stands."

---
