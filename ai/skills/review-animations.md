# review-animations

- Kind: skill
- Name: review-animations
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, animation, review
- Stack: react, css, motion
- Use when: you want existing animation or motion code reviewed (a diff or file) against a strict craft bar.
- Pairs with: improve-animations, find-animation-opportunities, animate

## What it is

A review skill based on Emil Kowalski's design engineering philosophy. It defaults to flagging; approval is earned.

## What it does

Reviews animation and motion code only, against a high craft bar (easing, duration, properties, reduced motion).
Flags problems with fixes.
Declines general code review and does not write features.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole skill set (including `review-animations`) from the repo README. Skill path in the repo: `skills/review-animations/SKILL.md`.

## Notes

- Verified from the local skill lock file (`source: emilkowalski/skills`, GitHub) and the repo README (license: MIT per GitHub).
- Repo README also offers a plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).
- The description says it only runs when explicitly invoked, but frontmatter has `disable-model-invocation: false`, so Invocation is `auto`.
