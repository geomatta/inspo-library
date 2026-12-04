# security-review

- Kind: skill
- Name: security-review
- Source: https://code.claude.com/docs/en/commands
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: user-only
- Area tags: security, review
- Stack: any
- Use when: you want a security check of a branch before it merges.
- Pairs with: code-review

## What it is

A skill built into Claude Code: security review of pending changes.

## What it does

Analyzes the changes on the current branch, the diff against origin's default branch, for risks such as injection, auth issues and data exposure.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/commands).

## Notes

- Documented as the `/security-review` command. Needs an `origin` remote. Invocation `user-only` is inferred from it being a typed command; not stated.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
