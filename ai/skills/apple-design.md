# apple-design

- Kind: skill
- Name: apple-design
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: design, motion, interaction, typography
- Stack: css, react, motion
- Use when: you build or review gesture-driven UI, springs, drag/swipe/sheet interactions, translucent materials, optical typography or reduced-motion behaviour in an Apple style.
- Pairs with: animate, emil-design-eng

## What it is

Apple's approach to fluid interfaces translated for the web, drawn mainly from the WWDC 2018 talk Designing Fluid Interfaces.

## What it does

- Teaches that motion should start from the current value, inherit the user's velocity, project momentum and stay interruptible.
- Uses springs as the tool, via CSS, Pointer Events, requestAnimationFrame and spring libraries such as Motion.
- Covers materials and depth, typography (optical sizing, tracking, leading), reduced motion, feedback, spatial consistency and restraint.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole Emil Kowalski skill set (this skill included). In Claude Code it can also be installed as a plugin: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced, for example `/emil:apple-design`).

## Notes

- Based on Apple's WWDC design talks as distilled by the skill author.
- Source path in the repo: `skills/apple-design/SKILL.md`. Install command copied from the repo README.
