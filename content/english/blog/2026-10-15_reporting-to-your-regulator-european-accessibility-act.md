---
title: "Reporting to your regulator under the European Accessibility Act"
date: 2026-10-15
slug: "reporting-to-your-regulator-european-accessibility-act"
categories:
  - "dutch-rules"
tags:
  - "european accessibility act"
  - "regulators"
  - "acm"
  - "afm"
description: "When your website or app does not meet the European Accessibility Act, you report it to your regulator yourself. What the ACM and the AFM ask for, how to set the impact level, and what an exception requires."
keywords:
  - eaa reporting obligation
  - report non-compliance eaa
  - acm accessibility report
  - afm eaa melding
  - disproportionate burden eaa
---

Under the European Accessibility Act (EAA), a company reports to its regulator when its service does not meet the accessibility requirements. This article explains what the ACM and the AFM ask for in a report, how you decide the impact of a problem, and what you need when you rely on an exception.

The ACM supervises webshops, apps and electronic communication services. The AFM supervises consumer banking services and financial e-commerce. Not sure which one is yours? Read [Who enforces web accessibility in the Netherlands?](/en/blog/who-enforces-web-accessibility-in-the-netherlands/)

## Two situations in which you report

The directive gives two reasons to report:

1. **Your service does not meet the requirements.** You take corrective measures and inform the authorities (Article 13(4)).
2. **You rely on an exception.** Meeting a requirement would be a disproportionate burden, or would change the basic nature of your service. You inform the authorities about that as well (Article 14(8)).

The AFM's reporting form has a third choice, because it treats the two exceptions separately. So a report to the AFM is about non-compliance, a disproportionate burden or a fundamental alteration.

## The deadline depends on the impact

The ACM and the AFM use the same four levels of impact on the consumer:

| Impact | What it means |
| --- | --- |
| **Critical** | A consumer with a disability cannot use the service, and cannot work around the problem. |
| **Serious** | A consumer with a disability cannot use part of the service, or can work around the problem only with a lot of effort. |
| **Moderate** | The service is difficult to use, but not impossible. |
| **Minor** | Consumers can work around the problem easily and use the service. |

A critical or serious problem you report within **one week**. A moderate or minor problem within **one month**. A problem you have fixed before the deadline does not have to be reported. Both regulators write that you start fixing the problem as soon as you find it.

The AFM gives a rule of thumb: a failure on a WCAG level A criterion has a serious or critical impact, a failure on a level AA criterion a moderate or minor one. The AFM calls this a guideline. The definitions in the table decide: can a consumer with a disability still use the service, and with how much effort?

## What goes in a report to the AFM

You report to the AFM through the AFM Portaal. Everyone at your company with an account for the portal can submit an EAA report. The AFM [lists the questions on the form](https://www.afm.nl/nl-nl/sector/themas/dienstverlening-aan-consumenten/toegankelijkheid/eaa-meldingen):

- **The type of report:** non-compliance, disproportionate burden or fundamental alteration.
- **Which part of the service:** the trade name, whether it is a website, an app, documents, e-mails or a physical product, and the function the consumer uses. The AFM's example is the "upload document" function in an online application process.
- **How it fails:** which accessibility problems there are and where. The AFM suggests naming the EN 301 549 criteria, and whether it applies to iOS or Android. The web criteria in EN 301 549 follow the WCAG numbering: criterion 9.2.1.1 is WCAG success criterion 2.1.1 Keyboard.
- **The impact level**, and optionally an estimate of how many consumers are affected.
- **For non-compliance only:** the measures you take, which departments are involved, the date you expect the problem to be solved, and whether there is an equivalent accessible alternative.

On that last point, the AFM writes that companies often name a visit to a physical office as the alternative. The AFM does not accept that as equivalent, because not everyone with a disability can go to an office.

## What goes in a report to the ACM

The ACM [asks for less detail on its page](https://www.acm.nl/nl/toegankelijkheid/toegankelijkheid-van-e-handelsdiensten-en-elektronische-communicatiediensten). You state which parts of your service are not accessible, and the impact level of each problem. You also make a plan to make your service fully accessible, and you send that plan with the report. In the form you give the date on which you expect your service to be fully accessible.

## When you report again

The two regulators describe this differently.

- **The ACM:** you report again when the expected date shifts, or when you find new problems with a higher impact than you reported. New problems at the same or a lower impact level do not need a new report.
- **The AFM:** when a fix takes longer than the deadline you gave, you make a new report. You cannot extend an old one. You do not have to tell the AFM when a problem is solved; the AFM assumes you solve it by the date you gave. Reports can be grouped per impact level.

In a new report you can refer to the earlier one. The ACM also writes that a company active in more than one EU country reports to the regulator of each of those countries.

## Relying on an exception

The directive applies the accessibility requirements only as far as meeting them does not fundamentally alter the service and does not impose a disproportionate burden (Article 14(1)). If you rely on one of the two, the directive asks you to:

- **assess it**, for a disproportionate burden with the criteria in Annex VI of the directive. Those criteria compare the net costs of accessibility with your overall costs and with your net turnover, and weigh the costs against the benefit for people with disabilities;
- **document the assessment**, and keep the results for five years after the service was last provided;
- **give a copy** to the regulator when it asks for one;
- **renew the assessment** of a disproportionate burden when the service changes, when the regulator asks, and in any case at least every five years (Article 14(5));
- **report it** to the regulator (Article 14(8)).

Three limits on the exception for a disproportionate burden:

- You still meet every requirement that is not a disproportionate burden. The exception covers part of the requirements, not your whole service.
- If you receive funding from someone else to improve accessibility, public or private, you cannot rely on it (Article 14(6)).
- The ACM writes that a lack of time or knowledge does not count as a disproportionate burden.

The AFM asks you to report the exception within a week of finishing your assessment. The ACM writes that you do not have to send the assessment with the report, but you must have it ready, because the ACM can ask for it.

The ACM also writes that a fundamental alteration is rare. It would mean that meeting the rules turns your service into a different service.

## What happens after you report

The AFM writes that it treats reports confidentially, and that it does not normally contact you unless it has questions. A report can lead the AFM to start an investigation. The ACM does not describe this on its page.

Since 25 June 2026, not reporting is a violation of Dutch law in itself. What that can cost is in [Fines under the European Accessibility Act in the Netherlands](/en/blog/fines-under-the-eaa-in-the-netherlands/).

## What you need before you can report

A report asks for three things that you only have after a test: which problems there are, where they are, and how much they affect a consumer. Without that, you cannot fill in the form, and you cannot tell which problems have a one-week deadline.

Every finding in our audit reports names the element where it occurs, the WCAG success criterion and a priority based on the impact on the visitor. Read what you get from an [accessibility audit](/en/accessibility-audit/), or start with a [mini audit](/en/mini-audit/).

## Questions

### Is our report made public?

The AFM writes that it treats reports confidentially. The ACM does not say so on its page.

### Do we have to report problems in PDF documents and e-mails?

The AFM names documents (PDF, Word or letters) and e-mails as parts of the service you can report on.

### Do we have to tell the regulator when a problem is fixed?

The AFM writes that this is not necessary. The ACM does not say so on its page. With both, you report again when the date you gave for the fix shifts.
