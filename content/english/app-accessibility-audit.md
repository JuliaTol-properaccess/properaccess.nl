---
title: "App audit"
meta_title: "Mobile app accessibility testing: iOS and Android | Proper Access"
layout: "audit"
type: "diensten"
weight: 3
date: 2026-03-29
slug: "app-accessibility-audit"
description: "We test mobile apps for digital accessibility. By hand, on real devices, with VoiceOver and TalkBack. So your app works for everyone."
tldr: |
  We test mobile apps by hand on real iPhones, iPads and Android devices, with VoiceOver and TalkBack. We test against WCAG 2.1 in combination with the European standard EN 301 549, the standard the European Accessibility Act also uses for apps. You get a report per component with concrete fixes, so your app works for everyone and meets the law.
keywords:
  - app accessibility testing
  - mobile app accessibility audit
  - WCAG app
  - iOS app accessibility
  - Android app accessibility
  - EAA mobile app
  - EN 301 549

service:
  serviceType: "WCAG audit for mobile apps"

banner:
  title: "Your app has to meet the European Accessibility Act. In less than 12 weeks it does, and it sells better"
  content: "More reach, better conversion and a stronger brand, because your app works for a larger group of users. An expert guides you, and you meet the European Accessibility Act (EAA) or the Dutch decree for government websites and apps (BDTO) with as little cost and effort as possible."
  bullets:
    - "**More reach**: the users who now cannot get any further in your app"
    - "**Better conversion** and a stronger brand"
    - "**Compliant with the EAA or the BDTO**, without stress"
  button:
    enable: true
    label: "Request a quote"
    link: "/en/contact/"

trust:
  label: "Apps tested for"
  names:
    - { name: "Rijksmuseum", link: "https://www.rijksmuseum.nl/en", lang: "nl", uitleg: "national museum of the Netherlands" }
    - { name: "Museumkaart", link: "https://www.museumkaart.nl", lang: "nl", uitleg: "Dutch national museum pass" }
    - { name: "Eteck", link: "https://www.eteck.nl", lang: "nl", uitleg: "Dutch supplier of heating and cooling" }
    - { name: "Museumvereniging", link: "https://www.museumvereniging.nl", lang: "nl", uitleg: "association of Dutch museums" }
    - { name: "NRC", link: "https://www.nrc.nl", lang: "nl", uitleg: "Dutch national newspaper" }
    - { name: "de Bijenkorf", link: "https://www.debijenkorf.nl", lang: "nl", uitleg: "Dutch department store chain" }

paginanav:
  - { label: "What you get", id: "voorbeeldrapporten" }
  - { label: "How we work", id: "werkwijze" }
  - { label: "Experience", id: "ervaring" }
  - { label: "What we test", id: "wat-we-testen" }
  - { label: "Price", id: "prijs" }
  - { label: "Questions", id: "vragen" }

faqs:
  - question: "Which guidelines do you use for apps?"
    answer: "We test against **WCAG 2.1** in combination with **EN 301 549**, the European standard that sets specific requirements for mobile apps. It is also the standard the European Accessibility Act (EAA) uses."
  - question: "Do you test on real devices or in an emulator?"
    answer: "On real devices. Emulators and simulators behave differently from real phones, especially in touch interaction, screen reader behaviour and system settings. We test on recent iPhones, iPads and Android devices."
  - question: "Which platforms do you test?"
    answer: "iOS (iPhone and iPad) and Android. If your app is available on both platforms, we test both. You can also start with one platform."
  - question: "How long does an app audit take?"
    answer: "3 to 5 weeks on average, depending on the number of screens and the complexity of the app. We plan around your release cycle."
  - question: "Do we have to share the source code?"
    answer: "No. We test the app the way a user experiences it: through the App Store or TestFlight (iOS) and the Play Store or an APK (Android). If you want us to review the code as well, we can add that."
  - question: "Do mobile apps have to be accessible too?"
    answer: "Yes. The **European Accessibility Act** (EAA) has applied since 28 June 2025 and also covers the mobile apps of companies that offer digital services, such as banking, travel booking, ticketing and e-commerce. Dutch government apps fall under the <span lang=\"nl\">Besluit digitale toegankelijkheid overheid</span> (BDTO), the Dutch accessibility decree for government, and each needs its own accessibility statement in the national <span lang=\"nl\">Register van Toegankelijkheidsverklaringen</span>."
  - question: "How is this different from a website audit?"
    answer: "In an app audit we test on real devices with the native screen readers (VoiceOver, TalkBack) instead of in browsers. We test touch interaction, gestures, screen rotation, and platform patterns that do not exist on the web, such as swipe navigation, haptic feedback and system accessibility settings."
  - question: "Can you test hybrid apps?"
    answer: "Yes. Whether your app is native, hybrid (React Native, Flutter) or a webview wrapper, we test the result on the device. For the user it does not matter how the app is built, only whether it works."
  - question: "What does an app audit cost?"
    answer: "An app audit costs **{{< feit prijzen.app_per_platform >}} per platform** (excl. 21% VAT). If you test your app on both iOS and Android, that is two platforms."
  - question: "Who can audit the accessibility of a mobile app?"
    answer: "At Proper Access we test iOS and Android apps by hand on real devices, with VoiceOver and TalkBack, against WCAG 2.1 in combination with EN 301 549, the European standard the European Accessibility Act uses for apps. You get a separate report per platform, with a user story, a screenshot and a direction for the fix per finding. We do not build apps ourselves, so we never review our own work. Apps we audited include those of the [Rijksmuseum](https://www.rijksmuseum.nl/en), the national museum of the Netherlands, [Museumkaart](https://www.museumkaart.nl), the Dutch national museum pass, and [Eteck](https://www.eteck.nl), a Dutch supplier of heating and cooling."
translationKey: "app-audit"
---

{{< section-full title="What is an accessibility audit of an app?" id="wat-is-het" >}}

You test an app differently from a website. You work with screens instead of pages, with
gestures instead of a mouse, and with system settings instead of browser settings. The screen
reader is part of the operating system itself: VoiceOver on iOS, TalkBack on Android.

The benchmark is EN 301 549, the European standard. It adopts the success criteria of WCAG 2.1
and adds requirements that do not exist on the web. Your app has to follow the text size the
user has set in the phone settings, and your screens have to work in both orientations. Those
two points are where we record findings in most apps, because a design in Figma is rarely
checked at 200% text size.

We test on recent iPhones, iPads and Android devices, not in an emulator. A simulator copies
the screen, but not the behaviour of the screen reader, the size of the touch targets or the way
the system handles reduced motion. That is where the findings are.

You do not need to share the source code. We use the app the way a user does, through
TestFlight or the App Store on iOS and through an APK or the Play Store on Android.

{{< /section-full >}}

{{< section-cards columns="2" bg="light" id="wat-we-testen" title="What we test in an app" subtitle="An app fails on different things than a website. These are the four areas where we record the most findings in every app audit." >}}
{{< section-card title="Screen reader and labels" >}}

Buttons announced as "button" without saying what they do, icons without an accessible name,
and decorative images that the screen reader picks up anyway. We also check the reading order:
in code it often follows the structure of the view, not what the user sees.

{{< /section-card >}}
{{< section-card title="Gestures and touch" >}}

Actions that only work with a swipe or a long press and have no alternative, and touch targets
too small to hit reliably. For someone with a motor impairment or a tremor, that decides whether
they can place an order or not.

{{< /section-card >}}
{{< section-card title="Text size and zoom" >}}

What happens when the user picks a larger font in the system settings. Fixed screen heights,
text that disappears behind a button and labels that are cut off are the most common findings
here, and also the easiest to prevent.

{{< /section-card >}}
{{< section-card title="Forms and processes" >}}

Logging in, creating an account, buying a ticket, completing a payment. We go through these
flows from start to finish, with the screen reader only, and check whether error messages are
announced and whether you can get back to the field that was wrong.

{{< /section-card >}}
{{< /section-cards >}}

{{< section-full title="What an app audit costs and what you get" id="prijs" >}}

An app audit costs {{< feit prijzen.app_per_platform >}} per platform, excluding 21% VAT. If
your app is in both stores, that is two platforms.

We do not charge twice for the same work. iOS apps and Android apps are written in different
languages, VoiceOver and TalkBack behave differently, and even in a hybrid app built with React
Native or Flutter each platform renders its own components. What passes on one can be a finding
on the other. That is also why you get a separate report per platform, with a separate sample
of screens.

For the [Rijksmuseum](https://www.rijksmuseum.nl/en), the national museum of the Netherlands,
we audited two apps this way, each with its own report. Other apps we audited are those of
[Museumkaart](https://www.museumkaart.nl), the Dutch national museum pass, and
[Eteck](https://www.eteck.nl), a Dutch supplier of heating and cooling.

An audit takes 3 to 5 weeks. We plan it around your release cycle, because a report that
arrives on the day of a major release helps nobody.

You get a report per element, not per success criterion. Every finding starts with a user
story from a user with a disability, with a screenshot of the screen, the assistive technology
and the device we used, and a concrete direction for the fix. You also get a CSV with all
findings, so you can import them straight into your backlog.

If you have a website as well as an app, an
[accessibility audit of the website](/en/accessibility-audit/) is a separate audit with its own
report. Dutch public sector bodies that fall under the BDTO need the same split for the
<span lang="nl">Register van Toegankelijkheidsverklaringen</span>, the national register of
accessibility statements: every digital channel has its own statement with its own evidence.

{{< /section-full >}}
