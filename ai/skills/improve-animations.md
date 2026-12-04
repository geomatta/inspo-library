# improve-animations

- Kind: skill
- Name: improve-animations
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, animation, review, planning
- Stack: react, css, motion
- Use when: you want a whole-codebase motion audit and a roadmap of animation fixes rather than a single-diff review.
- Pairs with: review-animations, find-animation-opportunities, animate

## What it is

A read-only audit skill. It surveys a codebase's animation code as a senior motion advisor.

## What it does

Surveys animation and motion code across the codebase.
Produces a prioritized audit of problems.
Writes self-contained implementation plans that other agents or cheaper models can execute.
Never applies changes to source code.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole skill set (including `improve-animations`) from the repo README. Skill path in the repo: `skills/improve-animations/SKILL.md`.

## Notes

- Verified from the local skill lock file (`source: emilkowalski/skills`, GitHub) and the repo README (license: MIT per GitHub).
- Repo README also offers a plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).
