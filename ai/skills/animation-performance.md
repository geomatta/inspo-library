# animation-performance

- Kind: skill
- Name: animation-performance
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: performance, animation, motion, debugging
- Stack: css, motion, react
- Use when: an animation is janky or drops frames, or you must choose a property, CSS vs WAAPI vs requestAnimationFrame, or decide on will-change.
- Pairs with: animate, review-animations

## What it is

A diagnostic skill that keeps web animations inside the frame budget and finds why one drops frames.

## What it does

- Covers the layout, paint and composite pipeline, composite-only properties and cheaper property swaps.
- Compares CSS, WAAPI and requestAnimationFrame, and Motion's hardware-accelerated path.
- Finds causes such as per-frame React re-renders, inherited CSS variable recalculation and blur cost, and when will-change helps.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole Emil Kowalski skill set (this skill included). In Claude Code it can also be installed as a plugin: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced, for example `/emil:animation-performance`).

## Notes

- Does not pick easing or duration (use `animate`) or judge whether motion should exist.
- Source path in the repo: `skills/animation-performance/SKILL.md`. Install command copied from the repo README.
