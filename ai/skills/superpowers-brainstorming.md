# superpowers-brainstorming

- Kind: skill
- Name: superpowers:brainstorming
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: planning, workflow
- Stack: any
- Use when: starting any creative or build work: a new feature, component, behavior change or plan, before implementing.
- Pairs with: superpowers:writing-plans, grill-me

## What it is

A process skill for finding out what the human actually wants, and why, before anything is built. Its description says it must be used before any creative work, in software or outside it.

## What it does

- Checks what is already known; a clear small request is just done.
- Looks at the project and given context before asking questions.
- Lays out approaches in their own message and has the human pick one.
- Writes a short or full design doc and gets approval.
- Then hands over to superpowers:writing-plans.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Overlaps with the personal grill-me skill; pick one per task.
