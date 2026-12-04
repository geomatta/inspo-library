# break-ui

- Kind: skill
- Name: break-ui
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: testing, frontend, design
- Stack: react, html, css
- Use when: you want to stress-test a component or screen with worst-case data: long names, missing fields, empty lists, huge counts, non-Latin text.
- Pairs with: emil-design-eng, prototype

## What it is

An adversarial skill that feeds a UI the realistic worst-case data and reports what breaks.

## What it does

- Finds the worst realistic value for every rendered field (long or unbreakable strings, one-letter names, missing fields, zero or huge counts, emoji, extreme numbers).
- Puts both datasets behind a "Demo data / Worst case" toggle.
- Reports everything that broke with the fix for each.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole Emil Kowalski skill set (this skill included). In Claude Code it can also be installed as a plugin: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced, for example `/emil:break-ui`).

## Notes

- Does not redesign (prototype), critique taste (emil-design-eng) or review motion (review-animations).
- Source path in the repo: `skills/break-ui/SKILL.md`. Install command copied from the repo README.
