# animation-vocabulary

- Kind: skill
- Name: animation-vocabulary
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, animation, design
- Stack: any
- Use when: you describe a motion effect vaguely and need its exact name, for example to prompt an AI or a designer.
- Pairs with: animate, choreograph

## What it is

A reverse-lookup glossary that maps a loose description of an animation ("the bouncy thing when a popover opens") to its precise term.

## What it does

- Reads the description for intent, not keywords.
- Returns the best matching term with a one-line definition, then one or two alternates with how they differ.
- Names effects only; it does not design or build them.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole Emil Kowalski skill set (this skill included). In Claude Code it can also be installed as a plugin: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced, for example `/emil:animation-vocabulary`).

## Notes

- Glossary content lives in the skill file itself.
- Source path in the repo: `skills/animation-vocabulary/SKILL.md`. Install command copied from the repo README.
