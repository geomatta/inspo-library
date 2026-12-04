# animate

- Kind: skill
- Name: animate
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, animation, frontend
- Stack: react, css, motion
- Use when: you ask to animate something, add motion, or build a transition and want it to feel right the first time.
- Pairs with: emil-design-eng, choreograph, animation-performance, animation-vocabulary

## What it is

A construction skill that turns a request for motion into an implementation, based on Emil Kowalski's animation philosophy. It writes the code; it does not audit or review.

## What it does

- Decides in order: whether to animate at all, its purpose, the tool, the properties, curve and duration, how it interrupts, how it exits.
- Writes an implementation meant to pass a strict motion review.
- Hands off: review to review-animations, codebase audits to improve-animations, React Native to animate-expo.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole Emil Kowalski skill set (this skill included). In Claude Code it can also be installed as a plugin: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced, for example `/emil:animate`).

## Notes

- On first invoke with no question it only answers a short ready line.
- Source path in the repo: `skills/animate/SKILL.md`. Install command copied from the repo README.
