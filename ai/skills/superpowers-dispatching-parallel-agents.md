# superpowers-dispatching-parallel-agents

- Kind: skill
- Name: superpowers:dispatching-parallel-agents
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: agents, workflow
- Stack: any
- Use when: you face 2 or more independent tasks (separate failing test files, subsystems or bugs) with no shared state or sequential dependency.
- Pairs with: superpowers:subagent-driven-development, superpowers:systematic-debugging

## What it is

A skill for splitting independent problems across subagents that work at the same time. Each agent gets a precisely written brief, never the session history.

## What it does

- Decides whether the problems are independent or related.
- Dispatches one agent per problem domain.
- Keeps each brief focused: scope, constraints, expected output.
- Reviews the returned results and checks for conflicts.
- Preserves the main context for coordination.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Spends tokens in a burst; do not use it for tasks that are cheap inline.
