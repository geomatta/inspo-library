# choreograph

- Kind: skill
- Name: choreograph
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, animation, interaction
- Stack: react, css, motion
- Use when: several elements animate together: staggered lists, hero entrances, view swaps, multi-step flows, an element leaving while siblings close the gap, or motion that feels mechanical.
- Pairs with: animate, animation-performance

## What it is

A skill for the relationships between animations: order, overlap, timing and stillness, so a group reads as one intentional motion.

## What it does

- Decides what moves, in what order, how much it overlaps and what stays still.
- Covers stagger, sequencing, crossfades and AnimatePresence modes, morphs and multi-step transitions.
- Leaves a single animation's easing, duration and origin to `animate`.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole Emil Kowalski skill set (this skill included). In Claude Code it can also be installed as a plugin: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced, for example `/emil:choreograph`).

## Notes

- Triggers include stagger, sequence, orchestration, popLayout and "feels robotic".
- Source path in the repo: `skills/choreograph/SKILL.md`. Install command copied from the repo README.
