---
title: "Testing with NVDA: getting started on Windows"
meta_title: "Learn to test with the NVDA screen reader | Proper Access"
date: 2026-12-07
slug: "testing-with-nvda-on-windows"
translationKey: "testen-met-nvda"
categories:
  - "tips-en-tools"
tags:
  - "nvda"
  - "screen reader"
  - "testing"
  - "wcag"
description: "NVDA is free and runs on any Windows computer. Installing it, the NVDA key, browse mode versus focus mode, how to hear that something is wrong, and which settings a test team should agree on."
keywords:
  - NVDA testing
  - learn NVDA
  - screen reader testing Windows
  - NVDA shortcuts
  - browse mode focus mode
  - NVDA settings for testing
tldr: "Download NVDA for free at nvaccess.org. The NVDA key is Insert or Caps Lock. In browse mode you read the page with the arrow keys and single letters work as quick navigation: H for headings, K for links, F for form fields. NVDA+F7 opens the elements list. Turn on the speech viewer so you can read back what was said."
howto:
  name: "Test a website with NVDA on Windows"
  description: "Install NVDA, turn on the speech viewer and go through a website with the most important screen reader checks."
  steps:
    - name: "Install NVDA"
      text: "Download NVDA from nvaccess.org and install it or create a portable copy. Set Insert or Caps Lock as the NVDA key."
    - name: "Turn on the speech viewer"
      text: "Open the NVDA menu with NVDA+N and turn on the speech viewer under Tools, so you can read back what NVDA says."
    - name: "Learn browse mode and focus mode"
      text: "Use browse mode to move through the page and focus mode to operate form fields; check which mode NVDA is in."
    - name: "Go through the page"
      text: "Have the page read aloud, open the elements list, test a form, check tables and see what happens when content changes without a reload."
---

On Windows you have to install a screen reader yourself. That is the only hurdle, and it is lower than it looks: NVDA is free and open source, made by the non-profit NV Access, and the download is small. Ten minutes later you hear your own website the way a blind visitor hears it.

What comes next confuses most people more than VoiceOver on a Mac does. NVDA has two modes, and if you don't know which one you are in, it seems as if your keyboard is broken. Those two modes get their own section below.

## Installing

Go to [nvaccess.org](https://www.nvaccess.org/download/) and download NVDA. The installer asks whether you want to install NVDA or create a portable copy. The portable copy runs from a USB stick without administrator rights, which helps on a work laptop where you are not allowed to install anything.

The NVDA key is <kbd>Insert</kbd>. Almost every command starts with that key, and manuals write it as NVDA. During installation, turn on the option that lets <kbd>Caps Lock</kbd> work as the NVDA key as well. On a laptop without a numeric keypad that saves a lot of trouble.

- **Start:** <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>N</kbd>.
- **Quit:** <kbd>NVDA</kbd> + <kbd>Q</kbd>.
- **Stop speech:** <kbd>Ctrl</kbd>.
- **Open the NVDA menu:** <kbd>NVDA</kbd> + <kbd>N</kbd>.

## Turn on the speech viewer first

Open the NVDA menu with <kbd>NVDA</kbd> + <kbd>N</kbd> and choose Tools, Speech viewer.

A window appears that shows as text what NVDA says. For testing, this is the most useful part of NVDA: you can read back exactly what was announced, copy the text into a finding, and show it to a developer who doesn't use a screen reader. A screenshot of that window next to a screenshot of the page makes a problem visible at once.

If the voice sounds too synthetic to work with, choose another synthesizer with <kbd>NVDA</kbd> + <kbd>Ctrl</kbd> + <kbd>S</kbd> and another voice in the speech settings, <kbd>NVDA</kbd> + <kbd>Ctrl</kbd> + <kbd>V</kbd>. The Windows OneCore voices sound more natural. You add voices for other languages in the speech settings of Windows.

## Browse mode and focus mode

This is where it goes wrong for most people, so read it once, slowly.

**In browse mode** you read the web page as a document. The arrow keys move a reading cursor through the text, and single letters work as quick navigation. You spend most of a test in this mode.

**In focus mode** your keystrokes go straight to the page. You need this as soon as you type in an input field, and in components operated with the arrow keys, such as a listbox or a tab panel.

NVDA usually switches between the two modes by itself and plays a sound when it does: two different tones, one per mode. <kbd>NVDA</kbd> + <kbd>Space</kbd> switches manually.

This gives you a test straight away. If someone builds a listbox from divs and a click handler, NVDA does not switch to focus mode, because there is no role that tells it to. The arrow keys then keep reading the page instead of moving through the options. If you have to press <kbd>NVDA</kbd> + <kbd>Space</kbd> yourself to make the component work, it does not work for a regular user.

## The commands you need

| What you want to do | Keys |
| --- | --- |
| Start NVDA | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>N</kbd> |
| Quit NVDA | <kbd>NVDA</kbd> + <kbd>Q</kbd> |
| Stop speech | <kbd>Ctrl</kbd> |
| Read everything from here | <kbd>NVDA</kbd> + <kbd>Down arrow</kbd>, or <kbd>NVDA</kbd> + <kbd>A</kbd> in the laptop layout |
| Read the window title | <kbd>NVDA</kbd> + <kbd>T</kbd> |
| Report where focus is | <kbd>NVDA</kbd> + <kbd>Tab</kbd> |
| Open the elements list | <kbd>NVDA</kbd> + <kbd>F7</kbd> |
| Switch between browse and focus mode | <kbd>NVDA</kbd> + <kbd>Space</kbd> |
| Move through a table | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>arrow keys</kbd> |
| Open the NVDA menu | <kbd>NVDA</kbd> + <kbd>N</kbd> |

On a laptop without a numeric keypad, choose the laptop layout in NVDA's keyboard settings. Some commands then use different keys.

## Quick navigation in browse mode

Single letters jump to the next element of that type. Add <kbd>Shift</kbd> to jump back.

| Key | Jumps to |
| --- | --- |
| <kbd>H</kbd> | Next heading |
| <kbd>1</kbd> to <kbd>6</kbd> | Next heading of that level |
| <kbd>K</kbd> | Next link |
| <kbd>B</kbd> | Next button |
| <kbd>F</kbd> | Next form field |
| <kbd>E</kbd> | Next edit field |
| <kbd>C</kbd> | Next combo box |
| <kbd>X</kbd> | Next checkbox |
| <kbd>R</kbd> | Next radio button |
| <kbd>T</kbd> | Next table |
| <kbd>L</kbd> | Next list |
| <kbd>I</kbd> | Next list item |
| <kbd>G</kbd> | Next graphic |
| <kbd>D</kbd> | Next landmark |
| <kbd>Q</kbd> | Next block quote |

These keys are why a daily user gets through a well-built page faster than you do with a mouse. They are also why a page without headings, without landmarks and with buttons that are really divs feels unusable: there is nothing to skip.

## How to go through a page

### 1. Have the whole page read aloud

Go to the top of the page with <kbd>Ctrl</kbd> + <kbd>Home</kbd> and press <kbd>NVDA</kbd> + <kbd>Down arrow</kbd>. Listen all the way through once, without taking notes. You hear the order of the content, how much comes before the main content, and whether something is read out that does not exist on screen.

### 2. Open the elements list

<kbd>NVDA</kbd> + <kbd>F7</kbd>. You get a window with links, headings, form fields, buttons and landmarks, each in its own view. Go through the list of headings and ask yourself whether it tells you what is on the page.

### 3. Fill in the form

Tab from field to field and listen to each one. You hear the label, the type of field and whether it is required. If you only hear "edit", the label is not connected to the field.

Then submit an empty form. Does NVDA report the error, or does it stay silent while red text appears on screen? Does focus move to the first field with an error? This is the step where I find the most issues in an audit.

### 4. Check the tables

Press <kbd>T</kbd> to go to a table and move from cell to cell with <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>arrow keys</kbd>. With each cell, NVDA names the column header and row header that belong to it. If you only hear the cell content, the headers are not marked up as `th`, and halfway through the table a user no longer knows what they are listening to.

### 5. Test what changes without a reload

Filters, shopping baskets, notifications, search suggestions. When something changes on screen, a user should hear that change too. Silence after a change is a problem, and too much speech is one as well: a live region that talks on every keystroke makes a search field unusable.

## What you hear when something is wrong

| What you hear | What is probably going on |
| --- | --- |
| "clickable" on plain text | A div or span with a click handler, without a role and without keyboard support |
| "graphic" plus a file name | The image has no alt text and NVDA falls back to the file name |
| Only "button", without a name | A button without an accessible name, usually an icon button |
| Text without "heading level" before it | The heading is only styled to look like one |
| "edit" without a label | The label does not belong to the field, or there is only a placeholder |
| No landmarks at all in the elements list | The page does not use `header`, `nav`, `main` and `footer` |
| Silence after an action that changes the screen | The change is not in a live region and does not receive focus |

What you hear is a signal, not a conclusion. Check the code before you write something down as a finding, because part of what you hear comes from the combination of browser and screen reader, not from the page.

## Testing as a team: agree on the settings

When several people test the same website, you want a difference in the result to come from the website and not from the setup. NVDA's default settings work for testing. Agree on these points and leave everything else as it is.

- **The same NVDA version.** The version number is under Help in the NVDA menu.
- **One browser.** What NVDA announces also depends on the browser. Choose one for the whole team, for example the latest version of Firefox.
- **A voice in the language of the website.** An English voice mispronounces Dutch text, and then you also can't hear whether the page passes on its language correctly. Open the speech settings with <kbd>NVDA</kbd> + <kbd>Ctrl</kbd> + <kbd>V</kbd>.
- **NVDA's own language.** You set it in the general settings, with <kbd>NVDA</kbd> + <kbd>Ctrl</kbd> + <kbd>G</kbd>. It sets the language of NVDA's menus and messages. If your testers don't speak Dutch but test a Dutch website, set it to English and keep the Dutch voice. Restart NVDA afterwards.
- **The speech viewer always on.** In the speech viewer window, tick "Show speech viewer on startup".
- **Save.** <kbd>NVDA</kbd> + <kbd>Ctrl</kbd> + <kbd>C</kbd> saves the settings.

With every finding, write down the NVDA version, the browser and its version, the Windows version, the URL and the steps you took. Add what NVDA said, copied from the speech viewer. Without those details, nobody can reproduce the finding.

## Where an NVDA test stops

**Don't close your eyes.** Keep the screen on while testing. You are looking for the difference between what is shown and what is said, and you only see that difference when you have both. A blindness simulation tells you little anyway: a daily user knows their screen reader, runs it at a speed you can't follow and knows the shortcuts.

**A screen reader test is one part of the work.** Contrast, zoom up to 400%, visible focus, keyboard-only operation, plain language and the texts in the report are all separate checks.

**NVDA is one screen reader.** JAWS behaves differently, so does VoiceOver on the Mac, and on phones VoiceOver and TalkBack differ again. If something works in NVDA with Firefox, it does not automatically work everywhere.

## Frequently asked questions about NVDA

### Is NVDA free?

Yes. NVDA is free and open source, made by NV Access. You download it at nvaccess.org, and there is a portable copy for computers where you can't install anything.

### What is the NVDA key?

<kbd>Insert</kbd>. During installation, turn on the option that lets <kbd>Caps Lock</kbd> work too, so you can use NVDA on a laptop without a numeric keypad.

### Why do my arrow keys suddenly do nothing?

You are probably in focus mode. <kbd>NVDA</kbd> + <kbd>Space</kbd> takes you back to browse mode, where the arrow keys read the page and single letters work as quick navigation.

### Which browser should I use with NVDA?

Firefox or Chrome. Both work well with NVDA and handle some components differently, so test in the browser your visitors use. In a test team, everyone uses the same one.

### Can I do an accessibility audit myself with NVDA?

You will find problems with it that no automated scan finds. A full audit covers more. In the Netherlands there is an extra requirement for an audit that a government body uses in the Register van Toegankelijkheidsverklaringen, the public register of accessibility statements: it has to follow a well-documented evaluation method, WCAG-EM or equivalent.

## Next steps

Start small. Install NVDA, turn on the speech viewer and press <kbd>NVDA</kbd> + <kbd>F7</kbd> once on your own homepage. The list of headings you see tells you more about the structure of your page in thirty seconds than a ten-page scan report.

Not sure whether something you hear is a real problem? Send your question to info@properaccess.nl.
