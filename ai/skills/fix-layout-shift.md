# fix-layout-shift

- Kind: skill
- Name: fix-layout-shift
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-04
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: performance, frontend, debugging, testing
- Stack: html, css, react
- Use when: content jumps while a page loads or after a click (late fonts, images, data, banners), a button moves right before you tap it, text changes width when a number updates, or you are asked to audit CLS or layout shift.
- Pairs with: animation-performance, break-ui, review-animations, mobile-native

## What it is

A hunting skill that finds every layout shift in an app, traces each to its cause, fixes the cause and records a before and after video of each fix.

## What it does

- Maps every route and the main user flows, including pages behind a login. The user signs in themselves; the skill never handles credentials.
- Loads each route on a slow connection with the cache off, at 390 px and 1440 px, and records each shift with its size, timing and the elements that moved (outlined in red on the video).
- Checks shifts after interaction: error text that pushes a submit button, labels that resize ("Copy" to "Copied!"), banners that slide in above a row, counts that go from 9 to 10.
- Fixes the cause: reserved space, explicit dimensions, matched font metrics, fixed-width numbers, skeletons the size of the content. It does not hide, fade or delay content to mask a shift.
- Expected movement (opening an accordion the user asked for) is not counted as a shift.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole set from the repo README. Skill path in the repo: `skills/fix-layout-shift/SKILL.md`. Plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski`.

## Notes

- The measuring script (`scripts/shifts.cjs` in the skill) needs `playwright-core` and Playwright's ffmpeg build in the project (`npm i -D playwright-core`, `npx playwright-core install ffmpeg`). Without a browser the skill falls back to the DevTools Performance panel or reading the code, and says which findings were inferred.
- Read from the repo's `SKILL.md`. Listed on https://aiforui.dev/skills but not installed on the machine this library was built on.
