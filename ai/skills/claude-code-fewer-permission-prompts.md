# fewer-permission-prompts

- Kind: skill
- Name: fewer-permission-prompts
- Source: https://code.claude.com/docs/en/commands
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: auto
- Area tags: workflow, security
- Stack: any
- Use when: you are tired of repeated permission prompts for safe read-only commands.
- Pairs with: update-config

## What it is

A skill built into Claude Code: scan transcripts and add an allowlist to reduce permission prompts.

## What it does

Scans your transcripts for common read-only Bash and MCP tool calls, then adds a prioritized allowlist to the project `.claude/settings.json` so those calls stop asking.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/commands).

## Notes

- Documented as a bundled skill (`/fewer-permission-prompts`). Review the list it writes before keeping it: an allowlist widens what runs unprompted.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
