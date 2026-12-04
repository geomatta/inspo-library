# update-config

- Kind: skill
- Name: update-config
- Source: https://code.claude.com/docs/en/commands
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: auto
- Area tags: workflow, agents
- Stack: any
- Use when: you want to allow a command, set an env var, or add or debug a hook in settings.json.
- Pairs with: fewer-permission-prompts, claude-approvals

## What it is

A skill built into Claude Code: configure the Claude Code harness through settings.json.

## What it does

Describe a settings change and the skill edits the matching settings.json: permissions, environment variables and hooks. Automated behaviours ("whenever X do Y") need hooks because the harness runs them, not the model. For theme and model it points to /config.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/commands).

## Notes

- Documented as a bundled skill (`/update-config [request]`).
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
