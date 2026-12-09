# A View Transition API for the rest of us

- URL: https://motion.dev/magazine/a-view-transitions-api-for-the-rest-of-us
- Added: 2026-12-09
- Kind: article
- Field: tech, design
- Purpose: knowledge, usable
- Topic: motion, navigation, performance
- Tech tags: View Transition API, Motion, animateView, JavaScript

## What it is

A Motion Magazine article (30 Jun 2026) that introduces `animateView()` from the core `motion` package, a wrapper around the native View Transition API. The author says it is now free and open source; it was earlier a Motion+ early-access feature.

## Why it is good

It shows six pain points of the native API, each with a concrete fix:

- unique `view-transition-name` management
- pseudo-element CSS
- interrupted transitions that snap
- aspect-ratio distortion
- lost clipping in nested elements
- no stagger

It also names the gaps that remain, such as scroll-position drift.

## Technique

`animateView(update, options)` with chained helpers: `.add(selector)` picks elements, `.enter()` and `.exit()` set keyframes, `.crop()`, `.group()` and `.class()` tune the transition, and `interrupt: "immediate"` handles interruptions. Timing comes from Motion's `spring` and `stagger`.

## When to use it

Shared-element and layout morphs, and enter/exit animations, in browsers with the View Transition API (Chromium, Safari 18+). It degrades gracefully elsewhere. Element-scoped transitions are not supported yet. Docs: https://motion.dev/docs/animate-view. The article's demos are Motion+ examples, so no public demo repo is linked. Licence of the code: not stated in the article; check the `motion` package.

## Related

none

## Linked component

none
