# code-review

- Kind: skill
- Name: code-review
- Source: https://code.claude.com/docs/en/code-review-local
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: auto
- Area tags: review, git
- Stack: any
- Use when: you want a bug-focused review before shipping a change.
- Pairs with: simplify, security-review, ship-local

## What it is

A skill built into Claude Code: review a diff, PR, branch or path for correctness bugs.

## What it does

Reviews the current diff or a PR number, branch or path for correctness bugs at an effort level (low to max, ultra for a multi-agent cloud review). `--fix` applies the findings, `--comment` posts them on the GitHub PR or GitLab merge request, `--max-findings` caps the count. Alias: `/review`.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/code-review-local).

## Notes

- Documented as a bundled skill. The max and ultra levels are the costliest and start many reviewer subagents; use them only on request.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
