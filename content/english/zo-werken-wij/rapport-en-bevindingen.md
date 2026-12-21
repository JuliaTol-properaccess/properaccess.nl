---
title: "3. The report"
hide_cta: true
meta_title: "Audit report with findings, user stories and the six-eyes principle | Proper Access"
type: "zo-werken-wij"
layout: "agency"
date: 2026-05-30
slug: "the-report"
url: "/en/how-we-work/the-report/"
translationKey: "zwj-rapport-en-bevindingen"
weight: 3
description: "How we write findings, why our report is organised per element, how you filter on impact in the HTML version, and who reviews the report before you receive it."
keywords:
  - accessibility audit report
  - wcag finding user story
  - report per element
  - six-eyes principle audit
  - html audit report
  - filter accessibility findings

banner:
  title: "Step 3: A report your developers and editors can start on right away"
  content: "A report your development team and editors can work with straight away. Organised per component, filterable on content or technology, with a user story and instructions to test it yourself for every finding, and reviewed by three people before it reaches you."
  button:
    enable: true
    label: "See an example report"
    link: "/en/contact/"

trust:
  label: "What sets our reports apart"
  names:
    - "Per element, not per SC"
    - "User story per finding"
    - "HTML version with filters"
    - "Export to PDF and Excel"
    - "Six-eyes principle"
---

{{< section-full >}}

The report is what remains when the audit is finished. For your team it is the manual for tackling the problems. For a regulator it is evidence. Both have to be correct, and both have to be readable: for the developers who build the fixes, for the editors who change texts and headings, and for the management that makes the planning and the budget.

That is why we spend a large part of the audit hours on writing. On choosing what exactly we include, how we phrase it, and how someone without prior knowledge can start on it tomorrow.

{{< /section-full >}}

{{< section-full title="Per element, not per success criterion" >}}

Most audit firms organise their report per success criterion. Under SC 1.1.1 you then find everything to do with alt texts: a missing alt on the homepage, a wrong alt in the news overview, an empty alt attribute in the footer. For the people who wrote WCAG that is logical. For the developer who has to fix it, it is not.

We organise the report per part of the website: header, footer, forms, modal, table, product card, checkout. Did we find five problems in one component? Then all five are together, not in five different places in the report. A developer opens the component they are building today, and knows straight away what needs to change.

It also works the other way round: an editor who only manages the content can open the page they are working on and go through the findings one by one.

{{< /section-full >}}

{{< section-full title="Every finding starts with a user story" >}}

Accessibility is not a technical subject. It is a user who cannot get through your website. But many reports are written so abstractly that the user behind each finding disappears completely. "SC 2.4.4, link has no accessible name" says nothing about who is affected, and why.

That is why every finding has a user story from the visitor with a disability. With several assistive technologies in one story, because a visitor usually uses more than one at the same time. For example:

<blockquote class="pa-user-story">I use a screen reader because I cannot see the page. If a button consists of an icon only, without a text alternative, I do not know what this button does.</blockquote>

Then comes the technical explanation: what is wrong, where it is on the site, which success criterion it refers to, and how to fix it. The user story is not decoration. It makes us understand the user first, before we describe the fix.

{{< /section-full >}}

{{< section-full title="The report is an HTML document with filters" >}}

You do not receive your report as a PDF that you have to search for in your email, but as an HTML document at its own URL. A link you share with your whole team, with filters to quickly find what is meant for you.

The HTML report has a few things that make the work easier:

- **Filter on impact.** Every finding has an impact label: severe, medium or low. With one click you filter the report on the severe ones only, to start where the problems are biggest.
- **Filter on content or technology.** Some findings are fixed by the editors, others in code. With one click you see only the part that is meant for you. Filtering on a specific component is not included, but the organisation per component makes that unnecessary.
- **Export.** You can export the report to PDF, for anyone who wants it on paper, or to Excel, for anyone who wants to link the findings to their own issue tracker. The export keeps the filters that are active at that moment.

Next to the report you receive a separate HTML presentation: an accessible presentation of the findings that shows your team where the digital accessibility of your website or app stands. Not a PowerPoint, but a web page that you click through and share internally with colleagues or management.

The report stays available until the re-check is finished. After that we close the URL, or keep it online for a while on request.

{{< /section-full >}}

{{< section-full title="At most three examples per finding" >}}

For each problem we find, we give at most three examples, and we state explicitly that they are examples and that the same pattern occurs in more places. The solution is often to change one component, not a hundred separate places.

For every finding we also explain how you can detect the problem yourself: which key, which tool, which behaviour shows where it goes wrong. So you get more than a list of bugs and problems: along the way you also learn to test yourself. In a next project, or in a new sprint without a planned audit, your team can find the first layer of errors themselves.

The full finding has a fixed structure:

- **What.** What exactly is going on.
- **Where.** On which pages and in which part, with a screenshot or HTML fragment, and how you reproduce it yourself.
- **Why.** Which success criterion it refers to, and who is affected, linked to the user story at the top.
- **How.** A concrete direction for the solution, in code if that helps, in words if that is enough.

{{< /section-full >}}

{{< section-full title="Six-eyes principle before the report goes out" >}}

No report leaves us before a second senior auditor has reviewed it. We work with the six-eyes principle: every report is checked by three people. That is not a formality. The reviewer checks whether the findings are correct, whether the examples are representative, whether the recommended solution works, and whether the user story names the right assistive technology.

At Proper Access only senior auditors work on audits. The report you receive is written by someone with at least three years of full-time audit experience, and reviewed by someone with more.

{{< /section-full >}}

{{< section-cta >}}

## Ready for step 3?

The report is what you have in hand to get started. Would you like to see an example report, or know what an audit of your site would show?

[Send us an email](/en/contact/) [See what an audit costs](/en/accessibility-audit/)

{{< /section-cta >}}
