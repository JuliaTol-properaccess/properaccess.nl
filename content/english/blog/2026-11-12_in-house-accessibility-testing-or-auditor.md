---
title: "Testing accessibility in-house or hiring an auditor?"
date: 2026-11-12
slug: "in-house-accessibility-testing-or-auditor"
categories:
  - "dutch-rules"
tags:
  - "european accessibility act"
  - "accessibility audit"
  - "testing"
description: "The European Accessibility Act does not require an audit. Can your own team test your website or app? What a scan finds, what testing by hand involves, and where the risk of judging your own work lies."
keywords:
  - accessibility audit or in-house testing
  - do we need an accessibility audit
  - web accessibility in the netherlands
  - eaa self-assessment
  - wcag testing in-house
---

Can your own team check whether your website or app meets the European Accessibility Act (EAA)? Yes, you may. The law does not require an audit. This article explains what testing involves, what an automated scan finds and what it misses, and when we think an outside auditor is worth the money.

## The law does not ask for an audit

The ACM [writes](https://www.acm.nl/nl/toegankelijkheid/toegankelijkheid-van-e-handelsdiensten-en-elektronische-communicatiediensten) that you do not need proof that your website or app is accessible. An independent WCAG audit is not required, and neither is a certificate, a label or a quality mark. What counts is that your website and app are accessible.

So the question is not whether you are allowed to test yourself. The question is whether your own test is good enough to rely on when the regulator tests your service.

## What an automated scan finds

A scan is fast and cheap, and it finds problems that are easy to recognise in the code: missing alternative text, low contrast, form fields without a label. For many success criteria, a scan can only tell you that something is there, not whether it works. It sees that an image has alternative text, but not whether that text describes the image.

A common estimate in the field is that a scan recognises about 30% of the WCAG success criteria. That is an estimate, not a measurement of ours, and it is about success criteria, not about the number of problems on your website. The rest is work by hand.

## What testing by hand involves

The standard behind the EAA, EN 301 549, sets the level at WCAG 2.1 levels A and AA. That is 50 success criteria. WCAG 2.2 has 55, and the ACM advises companies to work with WCAG 2.2 already. To test those by hand, your tester needs to:

- **operate the whole service with a keyboard only**, from the home page to the payment;
- **use a screen reader**, such as NVDA on Windows, VoiceOver on a Mac and an iPhone, and TalkBack on Android, and understand what a screen reader user hears;
- **zoom and resize**, to see whether content still works at 200% and on a small screen;
- **read the content**: headings, link texts, error messages, alternative text;
- **choose a sample**, because no one tests every page. WCAG-EM, the W3C method for evaluating a website, describes how to choose a representative sample. The ACM works with WCAG-EM.

For each problem, the tester then decides which success criterion it fails and how much it affects a consumer. You need that impact to know whether you have one week or one month to report it to your regulator.

## When in-house testing works

In-house testing works well for the checks that come back with every release. A developer who tests a new component with the keyboard and a screen reader before it goes live finds most problems while they are still cheap to fix. A content editor who checks headings and link texts keeps new pages from adding problems.

That kind of testing is something we advise every company to build into its process. It is also something your team can learn: our reports explain each finding with a user story from a visitor with a disability, so the team sees why it matters and how to recognise it next time.

## Where the risk lies

The risk of a full self-assessment is in two places.

**You judge your own work.** The people who built the checkout know how it is supposed to work. They do not run into the problems a first-time visitor with a screen reader runs into. We do not build or manage websites, so we never test our own work.

**The regulator does its own test.** When the ACM tests a webshop, it goes through the whole checkout, from adding a product to the basket to paying. If the ACM finds a problem your own test missed, that problem has not been fixed and has not been reported. Since 25 June 2026, not reporting is a violation of Dutch law in itself.

In our view, the baseline should come from someone who did not build the service: a full audit at the start, and again after a redesign or a move to a new platform. Between those audits, your own team keeps it accessible.

## A middle way

If you are not sure how far your own team gets, start small:

- **A mini audit.** A senior auditor checks your website or app by hand for up to five hours, and you get a report within five working days. It costs {{< feit prijzen.mini_audit >}} excluding VAT. You see how big the problem is before you decide on a full audit. Read more about the [mini audit](/en/mini-audit/).
- **Questions while you work.** If your team tests and fixes on its own, it can ask an auditor about a specific finding or component with [accessibility credits](/en/accessibility-credits/).

A full audit of a website starts at {{< feit prijzen.audit.eenvoudig >}} excluding VAT. Every report is reviewed by at least three experts before you receive it, and one retest within {{< feit hercontrole >}} is included. Read what you get from an [accessibility audit](/en/accessibility-audit/).

## Questions

### Is a scan enough to meet the EAA?

No. A scan recognises about 30% of the success criteria, by an estimate from the field. Problems with keyboard operation, screen readers and the meaning of content need a person to test them.

### Does the regulator accept our own test results?

The ACM writes that an independent audit is not required. What the ACM looks at is whether your website or app is accessible, and it tests that itself.

### Who in our team should do the testing?

Someone who knows the WCAG success criteria and can use a screen reader with confidence. Testing during development is work for developers, designers and content editors together. A full test of the whole service takes someone who did not build it.
