# superpowers-writing-plans

- Kind: skill
- Name: superpowers:writing-plans
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: planning, documentation
- Stack: any
- Use when: you have a spec or requirements for a multi-step task, before touching code.
- Pairs with: superpowers:brainstorming, superpowers:executing-plans, superpowers:subagent-driven-development

## What it is

A skill for writing implementation plans, as bite-sized tasks, for an engineer who has not seen the codebase.

## What it does

- Maps files and their responsibilities first.
- Documents decisions: files, names, signatures, spec values, tests per task.
- DRY, YAGNI, TDD, frequent commits.
- Saves to docs/superpowers/plans/YYYY-MM-DD-<feature>.md unless the user sets a location.
- Suggests splitting a multi-subsystem spec into separate plans.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Plan location and commit cadence can conflict with project rules; the user's preferences win.
