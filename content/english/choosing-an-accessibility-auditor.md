---
title: "You need an accessibility audit and every quote looks the same. Seven questions show the difference"
meta_title: "Choosing an accessibility audit company: 7 questions | Proper Access"
date: 2026-12-21
slug: "choosing-an-accessibility-auditor"
layout: sectie
sectie_layout: true
subtitle: "Seven questions that make the difference between a report nobody uses and a report your team can work with"
description: "Seven questions to ask before you choose an accessibility audit company: about manual testing, WCAG-EM, how the report is organised, independence and support afterwards."
keywords: "choosing an accessibility auditor, WCAG audit company, accessibility audit Netherlands, WCAG-EM, digital accessibility agency, comparing audit companies, WCAG audit quote"
translationKey: "auditbureau-kiezen"
hero_meta:
  - label: "Author"
    value: "Julia Tol"
  - label: "Last updated"
    value: "September 2026"
# De kop boven het FAQ-blok. Zonder dit veld staat er "Veelgestelde vragen".
faq_title: "Questions we get about this"
faqs:
  - question: "Do I have to have the audit done by an external company?"
    answer: "Not in general. The regulations do not say that you always have to hire an external auditor. You do have to be able to show how you assessed accessibility. For government organisations that evidence belongs with the accessibility statement; commercial services under the European Accessibility Act (EAA) have to be able to provide, on request, information that shows they meet the requirements. The reason to outsource it is a risk argument: if you built the site yourself and tested it yourself, the conversation with a regulator or a client afterwards is about your own judgement."
  - question: "Do you test against WCAG 2.1 or WCAG 2.2?"
    answer: "Against WCAG 2.2 level A and AA, 55 success criteria together. The applicable standard is EN 301 549 V3.2.1, which is based on WCAG 2.1 level A and AA; we test against 2.2 as an additional service. WCAG 2.2 is backwards compatible with 2.1, with one exception: success criterion 4.1.1 Parsing was removed because browsers now handle those errors themselves. So if you meet 2.2, you also meet 2.1."
  - question: "Does my website comply with the law once the report is done?"
    answer: "No. The report tells you where you stand and what needs to happen. What the law asks of you is an accessible website or app. The audit is the way to know what that takes, and the fixing comes after."
  - question: "Do I fall under the BDTO or the EAA?"
    answer: "Under the Dutch rules that depends on what your organisation is in legal terms. Government bodies and bodies governed by public law fall under the Besluit digitale toegankelijkheid overheid (BDTO), the Dutch decree on digital accessibility for government; commercial companies that supply the products and services listed in the directive to consumers, such as webshops, banking, booking travel, e-books and telecom, fall under the European Accessibility Act. For your own website or app one or the other applies, never both. Be careful with the term body governed by public law: it is a legal concept from procurement law with three conditions that all have to apply. A museum with a subsidy does not automatically fall under it. In the cultural sector the line is often not where you expect it, so put a borderline case to a lawyer. Read the explanation by the [Dutch government](https://www.rijksoverheid.nl/service/toegankelijkheid) (in Dutch) and [Directive (EU) 2019/882](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0882)."
  - question: "How long does an audit take?"
    answer: "A mini audit delivers results within a week. A full audit usually takes three to five weeks, including the internal review by the second auditor."
  - question: "Can I keep asking questions after the report?"
    answer: "Yes. Once you have a report from us, contact goes directly to a senior auditor. Questions go through accessibility credits: one question about one topic costs one credit, and follow-up questions in the same thread cost nothing extra. The credit is deducted when we answer, so a question that falls outside the scope costs you nothing. A credit costs {{< feit prijzen.strippenkaart.per_vraag_10 >}} and a bundle is valid for twelve months.\n\nIf you are not a client yet, you first speak to our account manager."
  - question: "What if you do not know a system?"
    answer: "We now know about 150, from custom frameworks to standard CMSs with modules and plug-ins on top. If you come with something we have not seen before, that changes little about the audit: we test what the visitor gets in the browser. When fixing, we think along about what is possible within the limits of your system."
paginanav:
  - label: "Seven questions"
    id: "zeven-vragen"
  - label: "Two promises"
    id: "beloften"
  - label: "Prices"
    id: "prijzen"
  - label: "Our experience"
    id: "ervaring"
---

{{< section-full >}}

You need to know how accessible your website or app is, and there are dozens of companies offering an audit. The quotes
look alike: WCAG 2.2 level AA, tested manually, report within a few weeks. The difference only becomes visible
once the report is on the table and your developers have to start working with it.

Below are seven questions that make that difference visible before you sign. Ask them of us,
and ask them of the other companies you talk to as well. If you end up with someone else because they answer the questions
better, that is a good outcome.

Do you then have a picture of what you need? See the [overview of accessibility audits](/en/accessibility-audit/) for the different types, the
method and what you get.

Want to start quickly? Go straight to [the seven questions](#zeven-vragen), [the price indications](#prijzen)
or [our experience](#ervaring). Prefer a short checklist first? Then at least check these five
points:

- is there enough manual testing, with real assistive software and relevant devices;
- is the sample representative, and is it clear what was and was not examined;
- do you get a report your team can turn into concrete improvements;
- is it clear who carries out the audit and how independent the company is;
- is it arranged beforehand which support and re-check you can get after the report.

{{< notice type="quote" title="Our most important advice" >}}
Ask several audit companies for a quote and ask for sample reports. When you read them, check two things: do you understand what it says, and do you know how to fix the finding?
{{< /notice >}}

**First something that is often told wrongly.** In the Netherlands, an audit done in-house is allowed. The regulations do not say in general that an external party has to carry out the audit, and some web agencies
deliberately do it themselves. The argument for outsourcing it anyway is about risk: if you deliver a
site you built yourself and tested yourself, the conversation with the regulator afterwards is about your
judgement. What the law asks of you is an accessible website or app. The audit is the way
to know where you stand.

{{< /section-full >}}

{{< section-cards columns="2" bg="light" id="zeven-vragen" title="Seven questions that make the difference" subtitle="Each of these questions has an answer you can use. Staying vague is an answer too." >}}

{{< section-card title="1. How much is tested manually?" >}}

An automated scan recognises about 30% of the success criteria. That is a rough estimate from the field,
not a universal measurement; the rest needs human judgement. Ask which part of
the audit consists of manual testing and what is used to test. Think of a
screen reader, the keyboard alone, zoom up to 400% and checking contrast and use of colour. A
full audit covers more than these four.

For apps that includes a real device, with VoiceOver on iOS and TalkBack on Android. An
emulator does not show you what a user really hears.

{{< /section-card >}}

{{< section-card title="2. Does the audit follow WCAG-EM?" >}}

The Dutch [Register of Accessibility Statements](https://www.toegankelijkheidsverklaring.nl/register) (in Dutch), where government bodies publish their statements,
asks that the audit behind your statement was carried out following
[WCAG-EM](https://www.w3.org/TR/WCAG-EM/). That applies to status A and to status B, so ask a company how it applies the method.

If you fall under the EAA and not under the BDTO, you do not need a statement in the Register. The
method is then still the reason a sample is representative of your whole site.

{{< /section-card >}}

{{< section-card title="3. Do you understand how to test yourself?" >}}

A WCAG audit examines a representative sample of pages or screens. The size depends
on the scope, the number of templates, the functionality and the different types of content. If you
fix all the errors in the sample, your whole website or app is not automatically
accessible.

Does the report explain how to find these problems on other pages too? With that knowledge you no longer depend on an audit company in the long run.

You can check things yourself with the [WCAG Radar by Proper Access](/en/tools/wcag-radar/), which runs 29 of its 50 checks for free in your own browser.

{{< /section-card >}}

{{< section-card title="4. How is the report organised?" >}}

Ask for a sample report and look at how the findings are structured. A classic WCAG report follows the ascending list of success criteria: the same date picker can appear under twelve different success criteria.

Another approach is to put all the problems within one component together. Everything that is wrong with that date picker is then in
one place, with a screenshot and code example.

{{< /section-card >}}

{{< section-card title="5. Who does the audit, and how much experience does the company have?" >}}

You learn accessibility testing in practice. A junior working through a checklist misses the
findings that matter, and does not recognise when something is technically correct and still
unusable in practice. A senior looks at the whole picture and judges whether there is an
[accessible alternative](/blog/toegankelijk-alternatief-1-klik-regel/) (in Dutch), so you do not
have to fix everything that looks like a problem at first sight. So ask who carries out the audit,
and not only who does the final check.

You can further judge how reliable a company is by its years of experience, the number of audits carried out and the share of clients who come back.

The ACM, the Dutch regulator for webshops and apps, tests websites itself and tells companies on which points they are not accessible. If it contacts you that way, an experienced auditor to discuss it with is very important.

{{< /section-card >}}

{{< section-card title="6. Does the company also build or manage websites?" >}}

A company that builds or manages websites itself will sooner or later assess its own work. That does not have to
be a problem as long as you know it, and it is a problem if you do not. Just ask, and
ask at the same time whether they have worked on your site.

We do not build websites and do not do content management, so we never assess our own work. Since August 2026 we do
sell software, the WCAG Radar. That is the complete list.

{{< /section-card >}}

{{< section-card title="7. What happens after the report?" >}}

Fixing is when the questions come. Ask what is arranged for that moment: can you go
to the auditor who did the audit, and what does that cost? How long does it take before you get an answer, and how does that contact work?

Agree on this before you start, so you know later what you can expect.

{{< /section-card >}}

{{< /section-cards >}}

{{< notice type="info" title="Use these questions as a checklist" >}}
Ask every company for an answer to these seven points and ask for a sample report. Look mainly at
what has been made concrete: scope, sample, testing tools, report format, auditor, independence
and support afterwards.
{{< /notice >}}

{{< section-full title="Two promises that do not hold" id="beloften" >}}

Two things sound good in a sales meeting and do not hold up.

The first is "with our tool you are WCAG compliant in one click". That is about overlay widgets:
a piece of JavaScript placed over your existing site. The problems underneath remain,
and for people who use a screen reader the site sometimes becomes harder to use.

The second is "we guarantee 100% accessibility". Nobody can guarantee that. How accessible your
site becomes depends on what you fix after the report, and an audit company does not do that work for
you.

{{< /section-full >}}

{{< section-full title="WCAG-EM: the five steps of the method" bg="light" >}}

WCAG-EM stands for Website Accessibility Conformance Evaluation Methodology 1.0, a Working
Group Note of the W3C from 2014. A Note is not a norm and not a standard. The Register of Accessibility Statements
requires it, and we know first-hand that the ACM works with it itself.

<img src="/images/pages/auditbureau-wcag-em-stappen-en.svg" alt="The five steps of WCAG-EM in a row: define the scope, explore the site, select a representative sample, test manually per success criterion, and report with evidence. At the bottom it says that the Register requires that the audit follows WCAG-EM." loading="lazy" style="width:100%;height:auto;margin:1.5rem 0;" />

The step that matters most in practice is the third. A sample that is not representative
produces a report that looks neat and does not cover your site. So ask how the sample
is put together and which templates, processes and interactive components are in it.

{{< /section-full >}}

{{< section-highlight title="What manual testing means" image="/images/pages/auditbureau-handmatig-testen-en.svg" >}}

A scan finds, for example, missing alt texts, empty buttons and some contrast errors.
Only manual testing shows how your site works with assistive software and with the keyboard alone.

This is what our own test list looks like. Ask a company what they test with and put the answers
next to it:

- two screen readers, VoiceOver on macOS and NVDA on Windows
- text-to-speech software on the text of your site
- operation with the keyboard alone
- speech recognition
- two browsers, Chrome and Firefox, one in a light and one in a dark theme
- zoom to 200% and to 400%
- resizing text
- contrast of text and of informative elements in the interface
- multimedia, as someone with a disability experiences it
- forms, on about 100 points

A scan finds only part of the problems. The exact ratio differs per site; so always ask
what a company tests manually.

{{< /section-highlight >}}

{{< section-tweekolom title="What an audit costs, roughly" bg="light" id="prijzen" >}}

{{< kolom-tekst >}}

The price depends on the size and complexity of your site or app. These are indications; you
always get a quote beforehand with the hours included.

All amounts exclude 21% Dutch VAT. Most websites fall in the medium category.

One thing we are strict about: we only do a content audit if the technology of the website
has also been audited, by us or by someone else. A content audit on its own gives half the
evidence, because a statement asks for evidence about the whole website and not only about the
editorial layer.

{{< /kolom-tekst >}}

{{< kolom-naast >}}

| Type of audit      | Indication          |
| ------------------ | ------------------- |
| Mini audit         | about {{< feit prijzen.mini_audit >}}         |
| Simple website     | from about {{< feit prijzen.audit.eenvoudig >}} |
| Medium website     | about {{< feit prijzen.audit.gemiddeld >}}       |
| Complex website    | about {{< feit prijzen.audit.complex >}}       |
| Content audit      | about {{< feit prijzen.contentaudit_vanaf >}}       |
| Technical audit    | about {{< feit prijzen.techniekaudit_vanaf >}}       |

{{< /kolom-naast >}}

{{< /section-tweekolom >}}

{{< section-full title="Where our experience comes from" id="ervaring" >}}

Since {{< feit track_record.sinds >}} we have carried out more than {{< feit track_record.audits >}} audits. That was {{< feit track_record.opdrachten >}} assignments for {{< feit track_record.opdrachtgevers >}} clients, and 40%
of them came back for a second assignment. Those figures are as of {{< feit track_record.peildatum >}}.

Our clients include the [Rijksmuseum](https://www.rijksmuseum.nl/en) (the national museum of the Netherlands), the [Van Gogh Museum](https://www.vangoghmuseum.nl/en) and the [Museumvereniging](https://www.museumvereniging.nl) (the association of Dutch museums), the
provinces of North and South Holland, the municipalities of Amersfoort, 's-Hertogenbosch and Alkmaar, and on
the commercial side [NRC](https://www.nrc.nl) (a Dutch national newspaper), [De Bijenkorf](https://www.debijenkorf.nl) (a Dutch department store chain), [Plus](https://www.plus.nl) and [Jumbo](https://www.jumbo.com) (two Dutch supermarket chains) and [Crisp](https://www.crisp.nl) (a Dutch grocery delivery app).

Besides the audit work, we study every week and test how browsers and assistive software really
behave. That is why we can usually answer questions about a specific combination of screen reader
and browser from our own observation.

{{< /section-full >}}

{{< section-highlight title="Why we report per component" image="/images/pages/auditbureau-rapport-per-element-en.svg" link="/en/how-we-work/the-report/" link_text="See what our report looks like" >}}

A classic WCAG report is organised per success criterion. That makes sense for the people who wrote WCAG and works
badly for the people who have to fix the problems. One date picker shows up under several success criteria. Your developer
first has to collect different pieces before anything can be changed.

We turn that around. Every finding belongs to a component on a page, and everything about that component is in one place.
Every finding starts with a user story from a visitor with a disability, so it is clear what goes wrong for someone
and not only which number is violated.

{{< /section-highlight >}}
