# gestures

- Kind: skill
- Name: gestures
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, interaction, mobile
- Stack: react, motion, css
- Use when: you build or fix drag, swipe, fling, hold or sheet interactions (drawers, bottom sheets, swipe-to-dismiss, drag-to-reorder, pull-to-refresh, hold-to-confirm), or a gesture feels laggy or jumps on release.
- Pairs with: animate, mobile-native, apple-design

## What it is

A skill for gesture-driven UI. Elements track the finger 1:1, carry release velocity and stay interruptible mid-animation.

## What it does

Guides drag, swipe and sheet implementations (triggers include Vaul, Motion drag props, snap points, rubber-banding, overscroll).
Covers tracking the pointer 1:1, velocity-based release, dismiss thresholds and catching an animation mid-flight.
Fixes gestures that feel disconnected from the finger or jump on release.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole skill set (including `gestures`) from the repo README. Skill path in the repo: `skills/gestures/SKILL.md`.

## Notes

- Verified from the local skill lock file (`source: emilkowalski/skills`, GitHub) and the repo README (license: MIT per GitHub).
- Repo README also offers a plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).
