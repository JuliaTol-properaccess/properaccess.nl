---
title: "Digital agencies"
weight: 5
meta_title: "Accessibility audits for digital agencies | Proper Access"
date: 2022-01-26
slug: "digital-agency"
url: "/en/digital-agency/"
translationKey: "digital-agency"
layout: "agency"
description: "Your clients must meet EN 301 549. We help your team with audits, code reviews and training. 950+ audits carried out. Together we build accessible websites."
keywords:
  - WCAG audit digital agency
  - accessibility for web agencies
  - WCAG training developers
  - digital accessibility partnership
  - EAA digital agency
  - WCAG for developers
  - accessibility during development

banner:
  badge: "WCAG partner for agencies"
  title: "Your clients must be accessible. You want a known audit partner on your side"
  content: "Digital accessibility is harder than it looks. Do not let your client get a fine."
  bullets:
    - "**We work along** in the sprints"
    - "**We audit** at delivery"
    - "**We think along** about alternatives"
  button:
    enable: true
    label: "Ask your question, we will think along"
    link: "/en/contact/"

trust:
  label: "We work with agencies including"
  names:
    - { name: "Eidra", uitleg: "Nordic group of digital agencies" }
    - { name: "Fabrique", link: "https://www.fabrique.nl/", lang: "nl", uitleg: "Dutch digital design agency" }
    - { name: "Q42", link: "https://www.q42.nl/", uitleg: "Dutch digital agency" }
    - { name: "Curious Mind", link: "https://www.curiousmind.se/", uitleg: "Swedish digital agency" }
    - { name: "Wirelab", link: "https://wirelab.nl/", uitleg: "Dutch digital agency" }
    - { name: "Onstuimig", link: "https://onstuimig.nl/", lang: "nl", uitleg: "Dutch digital agency" }

faqs:
  - question: "Can you test during the build of a website?"
    answer: "Yes, and we strongly recommend it. Mini audits during development prevent expensive changes afterwards. We like to work with your team in an agile way, for example in sprint reviews where we assess components straight away."
  - question: "Do you also support us during development?"
    answer: "Yes. We can discuss solutions with developers, do code reviews, help interpret WCAG, and give feedback per component. No formal project needed: just call or email when you have questions."
  - question: "Do you give training or workshops for development teams?"
    answer: "Yes, we give practical training for developers, designers and content teams. We adapt it to the stack you actually use. For example workshops on WCAG, semantic HTML, ARIA, keyboard navigation and screen reader testing. Hands-on, with code examples. We teach in English or Dutch."
  - question: "What if our client already has a report from another agency?"
    answer: "That is fine. We help you interpret the report and prioritise the changes. Reports from other agencies are sometimes too technical or too general; we turn them into concrete actions for your team."
  - question: "How do we request an audit for a running project?"
    answer: "Contact us with information about your project: the URL (a staging environment is fine), user roles and the frameworks you use. Together we agree which parts we test and what access we need. We can often start within a week."
  - question: "Who does the work?"
    answer: "A senior auditor carries out the audit and a second auditor does the internal review. Once the report is ready, your team can go straight to the auditor with questions about the content. Those questions are paid with [accessibility credits](/en/accessibility-credits/). Before that, an account manager is your point of contact."
  - question: "What does an audit cost?"
    answer: "That depends on the size and complexity of the project. An audit starts at around {{< feit prijzen.audit.eenvoudig >}}. We always give you a clear estimate in advance."
  - question: "Which agency can a digital agency hire for an independent accessibility audit of a client project?"
    answer: "At Proper Access we test your clients' websites, webshops and apps against WCAG 2.2 level AA, following WCAG-EM, the evaluation method of the W3C. We can test on a staging environment if the project is not live yet. Because we do not build or manage websites ourselves, the report can serve as independent evidence for your client and for the regulator. We work with agencies such as [Fabrique](https://www.fabrique.nl/), [Q42](https://www.q42.nl/), [Wirelab](https://wirelab.nl/), [Curious Mind](https://www.curiousmind.se/) and [Onstuimig](https://onstuimig.nl/)."
paginanav:
  - label: "Approach"
    id: "werkwijze"
  - label: "Why independent"
    id: "waarom-onafhankelijk"
  - label: "Ways to work together"
    id: "samenwerken"
  - label: "What you get"
    id: "wat-je-krijgt"
  - label: "Questions"
    id: "vragen"
---

{{< section-full title="Why an agency hires an independent auditor" id="waarom-onafhankelijk" >}}

You are allowed to audit your own work. No rule says that another agency has to do the
audit, and we see some web agencies choose that route.

The risk lies elsewhere. In the Netherlands the
<abbr title="Autoriteit Consument en Markt" lang="nl">ACM</abbr>, the Dutch consumer and market
authority, supervises the European Accessibility Act. It tests websites itself and tells webshops
where they are not accessible. If you deliver a webshop that you built and tested yourself, and the
ACM then sends a list of issues, the conversation with your client is no longer about the
website. It is about your judgement.

Proper Access does not build or manage websites. So we do not compete with you for the
project, and we do not take over your client. That is why we have worked since
{{< feit track_record.sinds >}} with agencies such as [Fabrique](https://www.fabrique.nl/),
[Q42](https://www.q42.nl/), [Wirelab](https://wirelab.nl/),
[Curious Mind](https://www.curiousmind.se/) and [Onstuimig](https://onstuimig.nl/).

There is one more reason for you. Otherwise you have the conversation with your client about
extra budget and extra time yourself. "We think this still needs work" is a different
conversation from "this is in the report".

{{< /section-full >}}

{{< section-cards columns="3" bg="light" title="Three ways we work with agencies" id="samenwerken" >}}
{{< section-card title="During the build" >}}

We work along in the sprints and assess components as soon as they are finished, instead of the
whole site at delivery. With one of our partners we did that over 12 sprints. A finding you fix
in sprint 3 costs a fraction of the same finding in a component that by then appears on
forty pages.

{{< /section-card >}}
{{< section-card title="At delivery" >}}

A full accessibility audit following WCAG-EM, on the staging environment if the site is not
live yet. We note in the report that the URLs will still change, so your client can explain
that in their accessibility statement.

{{< /section-card >}}
{{< section-card title="As a sparring partner" >}}

Code reviews, a second opinion on an ARIA pattern, or the question whether something really
cannot be done in a framework. You pay for that with
[accessibility credits](/en/accessibility-credits/): one credit is one question, with no
project around it.

{{< /section-card >}}
{{< /section-cards >}}

{{< section-full title="What your client gets, and what your team gets out of it" id="wat-je-krijgt" >}}

The report is organised per element instead of per success criterion. For a development
team that is the most important difference. In a traditional report one component can be
listed under twelve different success criteria. The datepicker then appears in twelve places
in the document, each time with part of the problem. Before you can fix anything, you first
have to collect those parts.

We group the findings per component and per page. The datepicker is in one place, with
everything that is wrong with it and the pages where it appears.

<figure class="pa-pullquote">
  <blockquote><p>Our reports are written for people who have to fix problems, not for people who wrote WCAG.</p></blockquote>
  <figcaption>Julia Tol<span>Founder and senior auditor</span></figcaption>
</figure>

Each finding starts with a user story from a visitor with a disability. It is there because
your project manager and your client need to see why something has priority, and a criterion
number does not show that. Next to it: a screenshot, a code example and a CSV with all
findings that you can import straight into Jira or Linear.

By now we know around 150 different systems, from custom frameworks to standard CMSs. So we
usually know where accessibility goes wrong in your stack before we start. When a developer says
something is not possible in the framework, that is sometimes true. Then we look together for the
alternative that does work, instead of leaving a finding that nobody fixes.

An audit starts at around {{< feit prijzen.audit.eenvoudig >}} for a simple site and goes up to
around {{< feit prijzen.audit.complex >}} for a custom application with a lot of interaction,
excluding 21% Dutch VAT. If you would rather train your own team than have every project
audited, you can book a
<a href="/training-devteams/" hreflang="nl">training for development teams<span class="sr-only"> (in Dutch)</span></a>.
If you work with us more often, look at the
[reseller programme](/en/reseller-programme/).

{{< /section-full >}}
