# superpowers-requesting-code-review

- Kind: skill
- Name: superpowers:requesting-code-review
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: review, workflow
- Stack: any
- Use when: a task or major feature is done, or before merging, and you want an independent review of the diff.
- Pairs with: superpowers:receiving-code-review, superpowers:subagent-driven-development

## What it is

A skill that dispatches a reviewer subagent with a precisely written brief to catch issues early. The reviewer never sees the session history.

## What it does

- Gets the base and head git SHAs.
- Fills the code-reviewer template (description, requirements, SHAs) for a general-purpose subagent.
- Fix Critical issues now, Important before proceeding, note Minor ones.
- Pushes back with reasoning if the reviewer is wrong.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Mandatory after each task in subagent-driven development and before merging to main.
