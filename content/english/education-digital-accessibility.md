---
title: "Education"
weight: 6
hide_cta: true
meta_title: "Digital accessibility in education | Proper Access"
date: 2026-03-07
slug: "education-digital-accessibility"
layout: "landing"
translationKey: "onderwijs"
description: "We test learning environments, exam environments and e-learning by hand, the way a student with a disability uses them. For each part you read how to fix it."
keywords:
  - digital accessibility education
  - accessibility audit learning environment
  - LMS accessibility audit
  - WCAG audit e-learning
  - e-learning accessibility
  - EAA education
  - BDTO education
trust:
  label: "Audits carried out for clients including"
  names:
    - { name: "SSR", link: "https://ssr.nl/", lang: "nl", uitleg: "training institute of the Dutch judiciary" }
    - { name: "RADIO", link: "https://www.it-academieoverheid.nl/", lang: "nl", uitleg: "Dutch government academy for digital skills" }
    - { name: "Onderwijsraad", link: "https://www.onderwijsraad.nl/", lang: "nl", uitleg: "advisory council on education to the Dutch government" }
    - { name: "Rijksmuseum", link: "https://www.rijksmuseum.nl/en", lang: "nl", uitleg: "national museum of the Netherlands" }
    - { name: "Provincie Zuid-Holland", link: "https://www.zuid-holland.nl/", lang: "nl", uitleg: "provincial government of South Holland" }

paginanav:
  - { label: "What we test", id: "testen" }
  - { label: "Which law", id: "wet" }
  - { label: "Approach", id: "werkwijze" }
  - { label: "Price", id: "prijs" }
  - { label: "Questions", id: "vragen" }

faqs:
  - question: "Can you test our learning environment, or only the website?"
    answer: "Both. We also test your exam environment, student portal, e-learning modules, videos and PDFs."
  - question: "Our learning environment is behind a login. How does that work?"
    answer: "You create a student test account for us. The environment does not need to be public."
  - question: "We have hundreds of e-learning modules. Do they all need to be audited?"
    answer: "No. We test a sample and write down what to change in all modules."
  - question: "Does our institution fall under the BDTO or the EAA?"
    answer: "That depends on what your institution is in legal terms. Read [which law applies to your institution](#wet). If in doubt, ask a lawyer."
  - question: "Can you also train our teachers and editors?"
    answer: "Yes. We give hands-on training on location, on accessible web content and on accessible PDFs from Word. We teach in English or Dutch. <a href=\"/trainen-van-webredactie/\" hreflang=\"nl\">See the training<span class=\"sr-only\"> (in Dutch)</span></a>."
  - question: "How long does an audit take?"
    answer: "Usually 3 to 5 weeks from start to report. We plan around your deadline."

sections:
  - type: hero
    eyebrow: "Education"
    title: "A learning environment where every student can take the exam on their own"
    intro: "We test your learning environment, exam environment and e-learning by hand, the way a student with a disability uses them. For each part you read what goes wrong and how to fix it."
    checks:
      - "**Report per element:** everything about one button or form in one place"
      - "**Tested with** NVDA, VoiceOver, keyboard only and zoom up to 400%"
      - "**A re-check and a one-hour review meeting** are included in the price"
    buttons:
      - { label: "Book an introductory call", link: "/en/contact/", pijl: true }
      - { label: "Call {{< feit contact.telefoon >}}", link: "tel:{{< feit contact.telefoon_tel >}}", variant: "outline" }
    visual: "visual-toets-en"

  - type: trust
    vinkjes: false

  - type: paginanav

  - type: cards
    id: "testen"
    eyebrow: "Scope"
    title: "What we test"
    intro: "Your website, and everything else a student needs to be able to study."
    columns: 4
    items:
      - icon: "fa-solid fa-graduation-cap"
        title: "Learning environment and student portal"
        text: "Course pages, handing in an assignment, checking grades, enrolling in a course. If a student cannot do that on their own, someone else has to do it for them. We test with a student account, in courses your students take."
      - icon: "fa-solid fa-stopwatch"
        title: "Exam environment"
        text: "An exam has a time limit. If a student with a screen reader cannot find the answers that belong to the question, that student loses time the rest of the group does have. We take a practice exam the way a student does."
      - icon: "fa-regular fa-circle-play"
        title: "E-learning modules"
        text: "Modules from an authoring tool have their own buttons, drag-and-drop exercises and videos. Do you have many? Then we test a sample and write down what to change in all modules."
      - icon: "fa-regular fa-file-lines"
        title: "Videos and PDFs"
        text: "A recorded lecture needs captions. A reader or syllabus in PDF needs headings, text alternatives and tables that a screen reader can read out."

  - type: law-chooser
    id: "wet"
    eyebrow: "Legislation"
    title: "Which law applies to your institution?"
    intro: "That depends on what your institution is in legal terms. The Netherlands has two laws for this."
    keuzes:
      - kicker: "Government body or public-law institution?"
        title: "Then the BDTO applies"
        text: "The <span lang=\"nl\">Besluit digitale toegankelijkheid overheid</span>, the Dutch decree on digital accessibility for government bodies, has applied since 2018."
      - kicker: "Neither of the two?"
        title: "Then the EAA may apply"
        text: "The European Accessibility Act has applied since 28 June 2025 to companies that offer digital services."
    uitleg:
      title: "When are you a public-law institution?"
      text: "It is a term from procurement law. There are three conditions and all three must apply:"
      punten:
        - "The purpose for which your institution was set up"
        - "Legal personality"
        - "Funding or supervision by the government"
      na: "So a contribution from central government alone is not enough. If in doubt, ask a lawyer. We test your learning environment, but we do not decide which law applies to you."
    donker:
      title: "Do you fall under the BDTO?"
      text: "Then each digital channel needs its own accessibility statement in the <span lang=\"nl\">Register van Toegankelijkheidsverklaringen</span>, the public Dutch register: your website, learning environment, student portal and apps. The audit must follow WCAG-EM, and a report counts for 36 months."
      button: { label: "Draw up your statement for free (Dutch tool)", link: "/tools/toegankelijkheidsverklaring-wdo/" }
    slot: "Under both laws lies the European standard EN 301 549. It refers to WCAG 2.1, levels A and AA. We test against WCAG 2.2, so with the 6 new criteria at those levels added. Want to know more? Read <a href=\"/digitale-toegankelijkheid/\" hreflang=\"nl\">what digital accessibility involves<span class=\"sr-only\"> (in Dutch)</span></a>."

  - type: cards
    id: "werkwijze"
    bg: "grijs"
    eyebrow: "Approach"
    title: "How we test"
    numbered: true
    columns: 3
    items:
      - title: "A student test account"
        text: "You create a student account for us. So the learning environment does not need to be public."
      - title: "Choosing a sample together"
        text: "Following WCAG-EM: the parts students use most, and the exam."
      - title: "Testing by hand"
        text: "A senior auditor tests with NVDA and VoiceOver, with the keyboard only, with zoom up to 400% and for contrast and use of colour."
      - title: "Review by a second auditor"
        text: "So three people review every report. We call that the six-eyes principle."
      - title: "Report per element"
        text: "Everything about a button, form or component is in one place, with a screenshot and the solution. Plus a CSV with all findings."
      - title: "A one-hour review meeting"
        text: "We go through the report together with your team."
    extra: "duo-blok"
    duo:
      donker:
        getal: "150"
        kop: "systems we know, from custom builds to standard platforms."
        text: "So we can see whether a problem is in the theme, a plugin or the platform itself. That decides who fixes it: your team or the supplier."
      licht:
        icon: "fa-solid fa-shield-halved"
        kop: "Independent."
        text: "We do not build learning environments and do not manage content. So we never assess our own work."

  - type: price-cards
    id: "prijs"
    eyebrow: "Price"
    title: "What it costs"
    intro: "The price depends on the size. A learning environment with an exam environment and a student portal is more work than one website. All amounts exclude VAT."
    items:
      - kicker: "Full audit"
        vanaf: true
        prijs: "{{< feit prijzen.audit.eenvoudig >}}"
        text: "Including the first re-check within {{< feit hercontrole >}} of the report and a one-hour review meeting."
        stijl: "accent"
        button: { label: "Request a quote", link: "/en/contact/" }
      - kicker: "Mini audit"
        prijs: "{{< feit prijzen.mini_audit >}}"
        text: "Want to know where you stand first? A senior auditor looks at the most important parts by hand. You get the report within 5 working days."
        stijl: "rand"
        button: { label: "Request a mini audit", link: "/en/mini-audit/", variant: "outline" }
      - kicker: "Questions after the report"
        prijs: "{{< feit prijzen.strippenkaart.per_vraag_10 >}}"
        text: "Through accessibility credits. One credit is one question."
        stijl: "grijs"
        button: { label: "About accessibility credits", link: "/en/accessibility-credits/", variant: "tekst" }

  - type: faq
    title: "Frequently asked questions"

  - type: cta-dark
    id: "contact"
    title: "Can every student at your institution take the exam on their own?"
    text: "Book an introductory call. Together we look at what is in your learning environment and what we audit."
    buttons:
      - { label: "Book an introductory call", link: "/en/contact/", variant: "licht", pijl: true }
      - { label: "Call {{< feit contact.telefoon >}}", link: "tel:{{< feit contact.telefoon_tel >}}", variant: "spook" }

  - type: feiten
    peildatum: "{{< feit track_record.peildatum >}}"

  - type: bron
---
