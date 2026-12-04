# superpowers-executing-plans

- Kind: skill
- Name: superpowers:executing-plans
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: workflow, planning
- Stack: any
- Use when: an implementation plan exists and you execute it yourself in the current session (inline), or no subagent tool is available.
- Pairs with: superpowers:writing-plans, superpowers:test-driven-development, superpowers:requesting-code-review

## What it is

A skill for executing a written plan task by task in one context, without a subagent per task. It ends with one fresh-context review of the whole branch.

## What it does

- Executes all tasks without pausing to ask whether to continue.
- Keeps a ledger as memory and records every decision as a ruling.
- Uses TDD as the per-task gate.
- Narrates at most one short line between tool calls.
- Finishes with a whole-branch review.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Cheaper than subagent-driven-development; gives up a fresh context and a reviewer per task.
