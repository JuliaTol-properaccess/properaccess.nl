---
title: "1. Scope and sample"
hide_cta: true
meta_title: "Scope and sample of a WCAG audit: how we decide what we test | Proper Access"
type: "zo-werken-wij"
layout: "agency"
date: 2026-05-30
slug: "scope-and-sample"
url: "/en/how-we-work/scope-and-sample/"
translationKey: "zwj-steekproef-en-scope"
weight: 1
description: "Before we test, we agree on what we test: which type of audit, which pages and flows, and which deadline. By email, without a required meeting."
keywords:
  - wcag audit scope
  - wcag sample
  - wcag-em method
  - choose audit type

banner:
  title: "Step 1: You know exactly what we test before we start"
  content: "Before we test, we decide together what we test. Which type of audit, which pages and flows, which deadline. By email. A meeting is not required, but you are welcome to have one."
  button:
    enable: true
    label: "Send us an email"
    link: "/en/contact/"

trust:
  label: "By email we agree on"
  names:
    - "Goal and deadline"
    - "Type of audit"
    - "Templates and flows"
    - "BDTO or EAA"
    - "Who supplies what"
---

{{< section-full >}}

Most audits start with an email. You describe what needs testing, what the deadline is, and whether anyone has looked at it before. We ask follow-up questions where needed, and within {{< feit reactietermijn >}} we send a quote with the scope, type of audit, price and lead time. An introductory meeting is not required, but you are welcome to have one.

We record the scope and the sample explicitly. An audit of "the website" sounds simple, but every website has situations that ask for a choice. Below we explain which choices those are.

{{< /section-full >}}

{{< section-full title="Which type of audit fits you?" bg="light" >}}

In the Netherlands we distinguish four types of audit. We explain them briefly below. By email we decide together which type fits, and sometimes that is a combination.

{{< /section-full >}}

{{< section-cards columns="2" bg="light" >}}
{{< section-card title="Full audit" >}}

The standard. We test all 55 success criteria of WCAG 2.2 at level A and AA, on a representative selection of pages. Suitable for websites and apps where you control both the technology and the content. Almost every Dutch public body and online shop chooses this one.

[Read about the full audit →](/en/accessibility-audit/)

{{< /section-card >}}
{{< section-card title="Content audit" >}}

Only the content, not the technology. Suitable when an external supplier is responsible for the technology and you cannot change it yourself. The technology then needs its own audit, which the supplier arranges. We test 33 success criteria. If we find a technical problem that falls within your supplier's audit, we report it to you separately, outside the report.

<a href="/contentaudit/" hreflang="nl">Read about the content audit<span class="sr-only"> (in Dutch)</span> →</a>

{{< /section-card >}}
{{< section-card title="Technical audit" >}}

For software suppliers and product teams who want a component, plug-in or complete platform tested. We test 48 success criteria: all of them except the criteria about multimedia and pure content.

<a href="/techniekaudit/" hreflang="nl">Read about the technical audit<span class="sr-only"> (in Dutch)</span> →</a>

{{< /section-card >}}
{{< section-card title="Re-check" >}}

A check of earlier findings, after you have fixed them. Dutch public bodies publish an accessibility statement with a status from A to E, and status A requires a re-check. What a re-check involves is on the page about the <a href="/hercontrole/" hreflang="nl">re-check<span class="sr-only"> (in Dutch)</span></a>.

{{< /section-card >}}
{{< /section-cards >}}

{{< section-full title="What is in scope, and what is not" >}}

The scope is the boundary of the audit. We record what falls inside it and what falls outside, and when in doubt we decide together before the audit starts.

Some common choices:

- **Subdomains.** We treat a subdomain such as `shop.yoursite.com` as a separate website. You can include it in the same audit, but it gets its own place in the sample with at least four pages. If you do not want it included, it stays out of scope.
- **Iframes and widgets.** We test embedded widgets and maps as well, also when they come from an external supplier. You cannot always change them yourself, but you do want to know whether a visitor with a screen reader can use them. What you then do with those findings is your decision: pass them to the supplier, look for an alternative, or leave them.
- **URLs with parameters.** A search results page where only the filter parameters differ counts as one page. We test one good example.
- **Processes with several steps.** A form across five screens, or a checkout with an intake and a payment step, counts as one whole. We include the starting point in the sample and go through the entire process.
- **Logged-in areas.** A section where visitors log in can be part of the audit, but we usually advise against it. The combination is often too complex for a sample of fifteen pages. A separate audit of the logged-in area works better.
- **Acceptance environment.** Testing on acceptance because production is not live yet? That is possible. We note in the report that the URLs will change later, so you can explain that in your accessibility statement.
- **Intranet or closed environments.** There we test with anonymised URLs and without screenshots of personal data.
- **Third-party content.** Comments from visitors, forum posts, documents that users upload themselves: you have no control over those. They fall outside the scope.

The law does not require some content to be accessible, such as map applications, old PDFs and old videos. We do test them, but we include the findings for information. You decide what to do with them: fix them because it helps your users, or leave them with an explanation in your accessibility statement. In the report we list exactly which parts this concerns, so you can justify that distinction in your statement.

{{< /section-full >}}

{{< section-full title="How we put together the sample" >}}

A manual audit is done on a representative selection of pages, not on all of them. That is the [WCAG-EM method](https://w3c.github.io/wai/wcag-em/), the international method of the W3C. The goal: a sample that gives as complete a picture as possible of the technology and content on your site.

The size depends on how large your website is:

- **Small:** about 12 pages
- **Medium:** 13 to 19 pages
- **Large:** 20 to 30 pages
- **Per subdomain:** at least 4 extra pages

We test very small sites, with fewer than 12 pages, in full.

Every sample contains at least:

- The homepage
- The contact page
- A page with search results
- At least one page with a form
- Important processes: signing up, ordering, registering
- Pages with special elements: multimedia, tables, iframes
- Two PDF documents, at least one of them with codes
- And 10% randomly chosen pages, to reach places that would otherwise be skipped every time

Testing an app? Then we put together a separate sample and a separate report per platform. iOS apps and Android apps are written in different programming languages, and hybrid apps render differently per platform. What works on one can fail on the other.

{{< /section-full >}}

{{< section-full title="Why a sample is enough" >}}

We are regularly asked whether ten pages are enough on a site with two thousand URLs. In more
than {{< feit track_record.audits >}} audits since {{< feit track_record.sinds >}}, we have seen that the problems are almost always in the templates. Adding
a page that uses the same template then gives you the same finding again. That time is better
spent on working out solutions. If there are exceptions, such as a map module or a PDF viewer,
we add those separately.

{{< /section-full >}}

{{< section-cta >}}

## Ready for step 1?

Send an email with what you want tested and your deadline. Within {{< feit reactietermijn >}} we send a quote with the scope, sample and price.

[Send us an email](/en/contact/) [See what an audit costs](/en/accessibility-audit/)

{{< /section-cta >}}
