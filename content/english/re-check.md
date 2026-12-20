---
title: "Re-check"
translationKey: "hercontrole"
hide_cta: true
meta_title: "WCAG re-check: proof that the audit findings are fixed | Proper Access"
layout: "landing"
date: 2026-05-30
url: "/en/re-check/"
description: "A re-check tests whether the findings from an earlier accessibility audit have been fixed correctly. The guideline is within 12 weeks of the audit; later is possible too."
keywords:
  - wcag re-check
  - accessibility audit re-check
  - accessibility statement evidence

trust:
  label: "What is included"
  names:
    - "You decide when"
    - "Every finding checked"
    - "Evidence for status A"
    - "Independent assessment"
    - "Report per element"

paginanav:
  - { label: "What we check", id: "controleren" }
  - { label: "Which audits", id: "audits" }
  - { label: "Price", id: "prijs" }
  - { label: "When", id: "wanneer" }
  - { label: "What we come across", id: "onderweg" }
  - { label: "What you get", id: "oplevert" }

sections:
  - type: hero
    eyebrow: "Re-check"
    title: "Your team fixed the audit findings. Now you need the proof"
    intro: "An audit shows what was wrong. A re-check shows that it has been fixed. For government organisations and for businesses."
    buttons:
      - { label: "Plan a re-check", link: "#contact", pijl: true }
      - { label: "Call {{< feit contact.telefoon >}}", link: "tel:{{< feit contact.telefoon_tel >}}", variant: "outline" }
    visual: "visual-hercontrole"

  - type: trust

  - type: paginanav

  - type: intro-split
    lead: "Fixing the issues is your work. But how do you know for sure that they are fixed? And how do you prove it?"
    text: |
      An audit shows where the problems are. Then your supplier, your editors or your development team start fixing them. That raises a question: does the fix really work? And how do you show that to your regulator?

      A re-check answers both questions. We go through every earlier finding, check whether the fix works, and check that no new problems have appeared. You get an updated report that you include as evidence in your accessibility statement.

  - type: cards
    id: "controleren"
    bg: "grijs"
    eyebrow: "Method"
    title: "What exactly we check"
    intro: "We use the same sample as in the original audit. For each finding we ask three questions."
    numbered: true
    columns: 3
    items:
      - title: "Is the problem gone?"
        text: "The fix has been made and we see it work: in the browser, with the screen reader and with the keyboard."
      - title: "Is it fixed properly?"
        text: "An illogical workaround does not count as a fix. A button that now has a name, but the wrong one, is still a problem."
      - title: "Are there new problems?"
        text: "This happens more often than you would expect. A component that finally works with the keyboard may have lost its visible focus along the way."
    extra: "status-bar"
    status_tekst: "You get an updated report with the status of every earlier finding, plus any new findings."

  - type: cards
    id: "audits"
    eyebrow: "For every audit"
    title: "For which type of audit?"
    intro: "We re-check every audit we have carried out before. The type of re-check follows the type of audit."
    columns: 3
    stijl: "rand"
    items:
      - { kicker: "After a", title: "Full audit", link: "/en/accessibility-audit/", linklabel: "Full re-check" }
      - { kicker: "After a", title: "Content audit", link: "/en/content-audit/", linklabel: "Content re-check" }
      - { kicker: "After a", title: "Technical audit", link: "/en/technical-audit/", linklabel: "Technical re-check" }

  - type: price-split
    id: "prijs"
    bg: "grijs"
    eyebrow: "Price"
    title: "What a re-check costs"
    donker:
      kicker: "First re-check"
      prijs: "Included"
      text: "The first re-check is included in the price of the audit. You schedule it within {{< feit hercontrole >}} of receiving the report."
    licht:
      kicker: "After that"
      prijs: "On quotation"
      text: "If you want another re-check, you get a separate quote. The price depends on the number of findings, because we go through all of them."
    notitie:
      icon: "fa-regular fa-calendar"
      kop: "Audit ordered before 23 October 2026?"
      text: "Then the quote from that time applies, and you get a separate quote for the re-check. It usually comes to between {{< feit prijzen.hercontrole_extra.van >}} and {{< feit prijzen.hercontrole_extra.tot >}}, excluding 21% VAT."

  - type: timeline
    id: "wanneer"
    eyebrow: "Planning"
    title: "When do you schedule it?"
    intro: "Our guideline: within {{< feit hercontrole >}} of receiving the report. The longer you wait, the more changes on the website. At some point the old sample no longer represents the site."
    items:
      - { title: "Audit starts", text: "Working towards a deadline under the European Accessibility Act or the Dutch government accessibility decree? Schedule the re-check now." }
      - { title: "Report delivered", text: "Your team starts fixing. In the client portal you tick off each finding once it is fixed." }
      - { title: "Within {{< feit hercontrole >}}", text: "The re-check. Is fixing taking longer? Let us know: this is not a hard limit.", accent: true }
      - { title: "Updated report", text: "The evidence for your accessibility statement.", eind: true }

  - type: cards
    id: "onderweg"
    bg: "grijs"
    eyebrow: "More than a checklist"
    title: "What we come across"
    intro: "We nearly always find things we need to report."
    columns: 3
    items:
      - icon: "fa-solid fa-right-left"
        title: "Replacement pages"
        text: "Has a page from the sample disappeared? Then we pick a comparable page and check it in full. Criteria that passed before can still fail there."
      - icon: "fa-regular fa-clone"
        title: "New components"
        text: "Has the team added a new card, modal or form to a page in the sample? Then we include it."
      - icon: "fa-solid fa-triangle-exclamation"
        title: "New errors in the fix"
        text: "For example an aria-label that accidentally overrides the visible label text, or a focus trap that is set too strictly."
    slot: "We write it all down. The goal is a website that works and a statement that is correct. A polished report is not the goal."

  - type: equation
    id: "oplevert"
    eyebrow: "Result"
    title: "What a re-check gives you"
    intro: "Status A in the Dutch government's Register of accessibility statements means: a complete audit no more than 3 years old, and the site meets all requirements."
    som:
      - { label: "Audit", sub: "what is wrong" }
      - { label: "Re-check", sub: "that it is fixed" }
      - { label: "Evidence", sub: "for your statement", accent: true }
    items:
      - label: "Government"
        title: "Evidence in the Register"
        text: "Dutch government organisations record the evidence in the Register of accessibility statements (Register van toegankelijkheidsverklaringen)."
      - label: "Businesses"
        title: "Evidence under the EAA"
        text: "Under the European Accessibility Act, supervision in the Netherlands is split between six regulators. For webshops and apps that is the Authority for Consumers and Markets (ACM)."
    slot: "In both cases an audit plus a re-check is the strongest form of evidence. A self-assessment does not give you that. An independent report in which every finding has been checked and verified does."

  - type: cta-dark
    id: "contact"
    title: "Schedule your re-check in time"
    text: "Your report is in the client portal. There you tick off each finding that is fixed and that we may check. So you do not have to wait until everything is done."
    buttons:
      - { label: "Send us an email", link: "mailto:info@properaccess.nl", variant: "licht", pijl: true }
      - { label: "Read about the audit itself", link: "/en/accessibility-audit/", variant: "spook" }

  - type: feiten
    peildatum: "{{< feit track_record.peildatum >}}"

  - type: bron
---
