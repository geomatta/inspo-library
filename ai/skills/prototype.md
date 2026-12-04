# prototype

- Kind: skill
- Name: prototype
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: design, frontend, interaction
- Stack: react, css
- Use when: you want several genuinely different versions of a UI piece (a toast, a pricing card, a hold-to-delete button) to flip through live and choose from.
- Pairs with: review-animations, animate, pick-ui-library

## What it is

A divergence skill. It builds multiple distinct versions of a described UI piece behind a visual picker.

## What it does

Builds variants that differ on a named axis (layout, density, personality, motion, interaction model); every variant fully works.
Renders them in an isolated prototype surface with a fixed picker UI (specified in PICKER.md).
Integrates into production code only for the variant the user picks.
Each variant meets the same craft bar (easing, sub-300ms motion, reduced motion).

## Install

`npx skills@latest add emilkowalski/skills` installs the whole skill set (including `prototype`) from the repo README. Skill path in the repo: `skills/prototype/SKILL.md`.

## Notes

- Verified from the local skill lock file (`source: emilkowalski/skills`, GitHub) and the repo README (license: MIT per GitHub).
- Repo README also offers a plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).
- The description says it only runs when explicitly invoked, but frontmatter has `disable-model-invocation: false`, so Invocation is `auto`.
