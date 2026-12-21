---
title: "2. Manual testing"
hide_cta: true
meta_title: "Manual accessibility testing: browsers, assistive technology and tools | Proper Access"
type: "zo-werken-wij"
layout: "agency"
date: 2026-05-30
slug: "manual-testing"
url: "/en/how-we-work/manual-testing/"
translationKey: "zwj-handmatig-testen"
weight: 2
description: "Automated scans find only part of the problems. The rest comes to light through manual testing with a screen reader, the keyboard and zoom."
keywords:
  - manual wcag testing
  - screen reader test
  - keyboard navigation test
  - wcag tools

banner:
  title: "Step 2: A scan misses most problems, so we test by hand"
  content: "This is where the real work happens. We go through every page with a screen reader, the keyboard, contrast tools and zoom levels, read the HTML and the accessibility tree, and carry out about two hundred small tests on every page."
  button:
    enable: true
    label: "Request an audit"
    link: "/en/contact/"

trust:
  label: "Assistive technology we use"
  names:
    - "NVDA + Firefox"
    - "VoiceOver + Safari"
    - "Keyboard only"
    - "PAC (for PDFs)"
    - "Contrast tools"
---

{{< section-full >}}

An automated scan is a good starting point and not an end point. Tools such as axe and WAVE catch part of the problems, mainly the things you can write down as a rule ("this field has no label", "this image has no alt text"). But most of WCAG cannot be tested automatically, because the subject is too complex. Whether an alt text is correct. Whether a focus order is logical. Whether a button has a recognisable name for someone who cannot see it.

This is the core difference between an automated scan and a manual WCAG audit. If you want to
know what such an audit delivers and which type fits you, read the page about the
[WCAG audit](/en/accessibility-audit/).

That is where we come in. For every page in the sample, we systematically go through all HTML elements while we simulate all kinds of disabilities. It is not difficult, but it is a lot of work. An average audit takes sixteen to twenty-four hours of testing.

{{< /section-full >}}

{{< section-full title="What automated tools do and do not find" >}}

- Automated tools recognise roughly 30% of the success criteria.
- Some of their findings are false positives.
- Almost all tools are American and do not know how Dutch audit firms interpret WCAG.

What automated tools find fairly reliably: missing alt attributes, form fields without a label, insufficient colour contrast on plain text, missing `lang` attributes, empty links, duplicate ids. All rule-based.

What they miss: whether an alt text describes the image correctly, whether the focus order matches the visual reading order, whether a dialog opens in the right place, whether the skip link lands in a logical place, whether a screen reader reads a table in an understandable way, whether a user can correct a form error, whether a process in steps works for someone who cannot see. That is what we do.

{{< /section-full >}}

{{< section-full title="Browsers and versions we use" >}}

We test in several browsers, because screen readers behave differently per browser. In the report we always record which versions were active during the audit. Otherwise you cannot reproduce anything a few months later.

A typical set:

- Chrome, latest stable version
- Firefox, latest stable version, together with NVDA
- Safari, latest stable version, together with VoiceOver
- PAC, only if there are PDFs in the sample

By default we test one browser in the light theme and another in the dark theme. Dark mode sometimes triggers its own colour settings, or focus styling that is fine in light mode disappears in dark mode. Testing it straight away means you do not find that out later.

We note the version and date per browser in the report. That helps later: at a re-check a few months on, we know exactly what the starting situation was.

{{< /section-full >}}

{{< section-full title="A selection of what we test" bg="light" >}}

The four cards below give an idea of what we look at. It is a small selection from the roughly two hundred tests we do on each page, but they are the four that most clients recognise.

{{< /section-full >}}

{{< section-cards columns="2" bg="light" >}}
{{< section-card title="Screen readers" >}}

NVDA with Firefox is our main combination for desktop. VoiceOver with Safari for macOS and iOS. We listen to what the screen reader reads out from a page, and check whether that matches what a user needs to understand and operate the page.

{{< /section-card >}}
{{< section-card title="Keyboard only" >}}

We disconnect the mouse. Does every interactive element work with Tab, Enter, Space and the arrow keys? Is the focus always visible? Does a modal close properly with Escape? Can we leave every widget again with the keyboard?

{{< /section-card >}}
{{< section-card title="Zoom and text spacing" >}}

We set the browser to 200% and 400% zoom, and to a width of 320 pixels. Does content disappear? Does text stop reflowing? Do buttons still work? And we test text spacing: we increase letter, word and line spacing and check that the layout still holds.

{{< /section-card >}}
{{< section-card title="Contrast and colour" >}}

We measure contrast on text, on interactive components and on informative icons. We check whether information also works without colour. For someone who is colour blind, an error must not be marked in red only.

{{< /section-card >}}
{{< /section-cards >}}

{{< section-cta >}}

## Ready for step 2?

The manual work is the core of what makes an audit valuable. Do you want to know how many hours to count on, or which type of audit fits best?

[Send us an email](/en/contact/) [See what an audit costs](/en/accessibility-audit/)

{{< /section-cta >}}
