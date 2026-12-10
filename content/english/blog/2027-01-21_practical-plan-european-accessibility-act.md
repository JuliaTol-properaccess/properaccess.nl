---
title: "A practical plan for the European Accessibility Act: from first audit to closed file"
date: 2027-01-21
slug: "practical-plan-european-accessibility-act"
categories:
  - "dutch-rules"
tags:
  - "european accessibility act"
  - "accessibility audit"
  - "action plan"
description: "How a company that sells to Dutch consumers gets its website or app to meet the European Accessibility Act: eight steps from scope and audit to fixes, reporting, a retest and keeping it accessible."
keywords:
  - european accessibility act plan
  - eaa action plan
  - accessibility audit netherlands
  - web accessibility in the netherlands
  - how to meet the eaa
---

You know the European Accessibility Act (EAA) applies to your company. What now? This article lists the steps in the order we advise companies that sell to Dutch consumers: eight steps, from deciding what to test to a closed file and a website that stays accessible after the next release.

The rules behind each step are in the earlier articles in this series. Start with [How web accessibility works in the Netherlands](/en/blog/how-web-accessibility-works-in-the-netherlands/) if you have not read it.

## Step 1: Decide what falls under the EAA

List the services you offer to consumers: the webshop, the app, the customer portal, the booking flow. For each one, check whether it is a service the EAA covers, and which Dutch regulator supervises it. For a webshop that is the ACM, for a bank or an insurer the AFM.

If your company has fewer than 10 employees, check first whether you are a micro-enterprise. The definition is in [Does the European Accessibility Act apply to your company?](/en/blog/does-the-eaa-apply-to-your-company/)

## Step 2: Set the scope of the audit

An auditor does not test every page. Under WCAG-EM, the W3C method for evaluating a website, the auditor tests a representative sample. The sample has to contain what consumers actually do on your website:

- the pages people arrive on, such as the home page, a category page and a product page;
- the processes they complete, such as search, registration, log-in and the checkout;
- the payment page of the bank or payment provider. We include that page in every audit with a payment step, also when a third party runs it. For that we need a test environment in which we can complete a payment.

Do you have a website and an app? Then they are two audits. We test apps on real devices, with VoiceOver on iOS and TalkBack on Android.

## Step 3: Choose how to start

There are two ways to start:

- **A mini audit**, if you first want to know how big the problem is. A senior auditor checks your website or app by hand for up to five hours, and you get a report within five working days. It costs {{< feit prijzen.mini_audit >}} excluding VAT. Read more about the [mini audit](/en/mini-audit/).
- **A full audit**, if you already know you need one. A full audit of a website starts at {{< feit prijzen.audit.eenvoudig >}} and of a webshop at {{< feit prijzen.webshop.eenvoudig >}}, excluding VAT. You get a quote with the scope and the hours before we start. Read more about the [accessibility audit](/en/accessibility-audit/).

## Step 4: Read the report and set priorities

Our reports are organised per element, such as the main menu or the date picker, and not per WCAG criterion. Every finding starts with a user story from a visitor with a disability, and has a priority based on the impact on that visitor.

Do not try to read the report from front to back. Start with the findings that have the highest impact. Problems with a critical or serious impact on consumers also have the shortest reporting deadline.

## Step 5: Report what you cannot fix in time

In the Netherlands, the ACM and the AFM give one week to report a problem with a critical or serious impact, and one month for a moderate or minor one. A problem you fix within that time does not have to be reported. Since 25 June 2026, not reporting is a violation of Dutch law in itself.

So after step 4, sort the findings into two groups: what your team can fix within a week, and what needs to be reported. The details are in [Who enforces web accessibility in the Netherlands?](/en/blog/who-enforces-web-accessibility-in-the-netherlands/)

## Step 6: Fix, per team

Accessibility problems are not only a job for developers. Our reports come with an action plan per team:

- **Development**: code, components, keyboard operation, the way a screen reader reads the page.
- **Design**: contrast, focus indicators, the size of buttons and links.
- **Content**: headings, link texts, alternative text for images, PDF documents.

Give each team an owner, and put the findings in the tools the teams already use. The findings can be exported to Jira and GitHub, or as a CSV file.

## Step 7: The retest

When your team has fixed the findings, we test again. One retest is included in the price of every audit. It takes place within {{< feit hercontrole >}} of the delivery of the report. We keep to that deadline.

After the retest you know which findings are solved and which are not. That is the moment you can close the file, and write the information about the accessibility of your service.

## Step 8: Publish, and keep it accessible

The EAA asks you to publish information about how your service meets the accessibility requirements. What goes in it is in [What meeting the European Accessibility Act means for your website or app](/en/blog/what-meeting-the-eaa-means-for-your-website/).

The directive also asks you to keep meeting the requirements when your service changes. In practice:

- add accessibility to the definition of done of every user story;
- test new components with the keyboard and a screen reader before they go live;
- plan a new audit after a redesign or a new platform.

## Questions

### Can we fix everything ourselves after the audit?

Yes. The report tells your team what is wrong, why it matters to the visitor and how to fix it. If your team has a question about a finding, you can ask the auditor who wrote the report, with [accessibility credits](/en/accessibility-credits/).

### Who in our company should own this?

Someone who can set priorities across development, design and content, for example a product owner or the head of e-commerce.
