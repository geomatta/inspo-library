# simplify

- Kind: skill
- Name: simplify
- Source: https://code.claude.com/docs/en/commands
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: auto
- Area tags: review, workflow
- Stack: any
- Use when: a change is done and you want a quality and cleanup pass.
- Pairs with: code-review

## What it is

A skill built into Claude Code: review changed code for reuse and simplification, then apply the fixes.

## What it does

Runs four review agents in parallel over the changed code: reuse of existing helpers, simplification, efficiency, and right level of abstraction. Applies the fixes. It does not look for correctness bugs. A path or PR reference narrows the target.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/commands).

## Notes

- Documented as a bundled skill (`/simplify [target]`). Spawns parallel agents, so it costs more tokens than a single pass.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
