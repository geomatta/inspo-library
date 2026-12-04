# superpowers-subagent-driven-development

- Kind: skill
- Name: superpowers:subagent-driven-development
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: agents, workflow
- Stack: any
- Use when: you execute an implementation plan with independent tasks in the current session and want fresh-context workers.
- Pairs with: superpowers:writing-plans, superpowers:requesting-code-review, superpowers:dispatching-parallel-agents

## What it is

A skill for executing a plan by dispatching a fresh implementer subagent per task, a spec and quality review after each, and a broad review of the whole branch at the end.

## What it does

- One implementer subagent per task with a crafted brief.
- Task review (spec compliance and code quality) after each task.
- Whole-branch review at the end.
- Runs continuously; stops only for irreversible or security-sensitive actions, side effects outside the worktree (merge, push, publish) or a broken plan.
- Records decisions as rulings in a ledger.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Higher token cost than executing-plans; buys a fresh context and a second look per task.
