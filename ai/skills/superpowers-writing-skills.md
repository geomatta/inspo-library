# superpowers-writing-skills

- Kind: skill
- Name: superpowers:writing-skills
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: agents, documentation
- Stack: any
- Use when: you create or edit a skill, or verify a skill works before deploying it.
- Pairs with: writing-for-agents, superpowers:test-driven-development

## What it is

A skill that applies TDD to process documentation: write pressure scenarios, watch agents fail, write the skill, watch them comply, close loopholes.

## What it does

- Maps TDD concepts to skill creation (test case = pressure scenario with a subagent).
- Explains what a skill is and is not (reusable technique, not a narrative).
- Points to Anthropic's official skill authoring best practices.
- Notes where personal skills live (~/.claude/skills/).

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Requires understanding superpowers:test-driven-development first.
