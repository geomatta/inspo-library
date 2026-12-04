# claude-approvals

- Kind: skill
- Name: claude-approvals
- Source: https://code.claude.com/docs/en/approvals
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: auto
- Area tags: review, git, security
- Stack: any
- Use when: you create or change an approvals policy, or ask how its check works.
- Pairs with: update-config

## What it is

A skill built into Claude Code: author and tune .claude/approvals.yml policy files and classifiers.

## What it does

Edits, explains or tunes a Claude Approvals policy file (`.claude/approvals.yml`) or custom classifier (`.claude/classifiers/`), and answers questions about its check, cost and speed. Also used before or after the Claude GitHub App is uninstalled or suspended.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/approvals).

## Notes

- Documented as a bundled skill. Requires Claude Code v2.1.331 or later and feature-flag fetching. The skill text warns that harmless-looking edits can let changes merge unreviewed. Not for CODEOWNERS, branch protection, GitHub Actions or Claude Code permission settings.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
