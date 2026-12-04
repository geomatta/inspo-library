# init

- Kind: skill
- Name: init
- Source: https://code.claude.com/docs/en/commands
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: user-only
- Area tags: documentation, workflow
- Stack: any
- Use when: you start work in a new repo and want a starter CLAUDE.md.
- Pairs with: writing-for-agents

## What it is

A skill built into Claude Code: create a CLAUDE.md for the project.

## What it does

Initializes the project with a CLAUDE.md guide. With `CLAUDE_CODE_NEW_INIT=1` it runs an interactive flow that also covers skills, hooks and personal memory files. It offers to import Codex or Gemini CLI configuration it finds.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/commands).

## Notes

- Documented as the `/init` command, not labelled a bundled skill, though it is in the user's skill list. Invocation `user-only` is inferred from it being a typed command; not stated.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
