# find-animation-opportunities

- Kind: skill
- Name: find-animation-opportunities
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, animation, review
- Stack: react, css, motion
- Use when: you ask what could be animated here, or want an interface to feel more alive, and want a filtered list of high-conviction motion spots.
- Pairs with: improve-animations, review-animations, remove-animations, animate

## What it is

A read-only search skill. It sweeps a codebase or UI for places that should animate and rejects most candidates.

## What it does

Searches an interface for moments that benefit from motion.
Rejects candidates that should not animate (restraint is the point, based on Emil Kowalski's "You Don't Need Animations").
Proposes each kept opportunity with exact values (curve, duration, properties).
Never modifies source code; implementation is handed to another skill or agent.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole skill set (including `find-animation-opportunities`) from the repo README. Skill path in the repo: `skills/find-animation-opportunities/SKILL.md`.

## Notes

- Verified from the local skill lock file (`source: emilkowalski/skills`, GitHub) and the repo README (license: MIT per GitHub).
- Repo README also offers a plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).
