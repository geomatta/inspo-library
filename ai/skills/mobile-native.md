# mobile-native

- Kind: skill
- Name: mobile-native
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: mobile, frontend, layout
- Stack: any
- Use when: a web app is built for or reviewed on a phone, something works in Chrome but feels wrong on a phone, or you build a PWA, bottom sheet, carousel, full-screen layout or touch interaction.
- Pairs with: gestures, animate

## What it is

A skill of small CSS and meta-tag fixes that make a web app feel installed rather than like a website in a browser.

## What it does

Covers sticky hover states, tap highlight flashes, the 100vh bug, inputs that zoom the page, laggy taps and pull-to-refresh hijacking scroll.
Covers content under the notch (safe areas), long-press text selection on buttons, carousels that scroll the wrong way and mismatched status bars.
States the rule to test on real hardware.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole skill set (including `mobile-native`) from the repo README. Skill path in the repo: `skills/mobile-native/SKILL.md`.

## Notes

- Verified from the local skill lock file (`source: emilkowalski/skills`, GitHub) and the repo README (license: MIT per GitHub).
- Repo README also offers a plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).
