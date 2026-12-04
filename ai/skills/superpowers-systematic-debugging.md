# superpowers-systematic-debugging

- Kind: skill
- Name: superpowers:systematic-debugging
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: debugging, workflow
- Stack: any
- Use when: you meet any bug, test failure, build failure or unexpected behavior, before proposing a fix.
- Pairs with: superpowers:test-driven-development, superpowers:verification-before-completion

## What it is

A debugging process skill with one iron law: no fixes without root cause investigation first.

## What it does

- Four phases; root cause investigation comes before any fix.
- Reads errors fully, reproduces consistently, checks recent changes.
- Gathers evidence before forming a hypothesis.
- Applies especially under time pressure or after failed fixes.
- Forbids symptom fixes.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Use it before domain skills when fixing a bug.
