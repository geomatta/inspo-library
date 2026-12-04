# remove-animations

- Kind: skill
- Name: remove-animations
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, animation, performance
- Stack: react, css, motion
- Use when: an interface feels slow or over-animated, you want to tone down motion, or ask which animations to remove (motion on keyboard actions, high-frequency surfaces, decoration).
- Pairs with: find-animation-opportunities, improve-animations, review-animations

## What it is

A subtractive skill. It finds animations an interface does not need and removes them.

## What it does

Finds motion on keyboard actions, high-frequency surfaces, functional data and purposeless decoration.
Removes it and cleans up what it leaves behind.
Edits code only to subtract; never adds or retunes motion.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole skill set (including `remove-animations`) from the repo README. Skill path in the repo: `skills/remove-animations/SKILL.md`.

## Notes

- Verified from the local skill lock file (`source: emilkowalski/skills`, GitHub) and the repo README (license: MIT per GitHub).
- Repo README also offers a plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).
