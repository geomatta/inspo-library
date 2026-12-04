# superpowers-receiving-code-review

- Kind: skill
- Name: superpowers:receiving-code-review
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: review, workflow
- Stack: any
- Use when: you receive code review feedback and must decide what to implement, especially when an item is unclear or technically questionable.
- Pairs with: superpowers:requesting-code-review

## What it is

A skill for handling review feedback with technical rigor instead of performative agreement or blind implementation.

## What it does

- Reads all feedback, restates each requirement, verifies it against the codebase.
- Stops and asks if any item is unclear, before implementing any.
- Forbids filler agreement such as "You're absolutely right".
- Pushes back with technical reasoning when feedback is wrong.
- Implements one item at a time and tests each.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Applies to feedback from the human and from reviewer agents.
