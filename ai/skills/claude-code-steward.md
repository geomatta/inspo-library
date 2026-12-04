# steward

- Kind: skill
- Name: steward
- Source: https://code.claude.com/docs/en/ship-command
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: user-only
- Area tags: git, workflow
- Stack: any
- Use when: a PR is already open and you want CI failures and comments handled for you.
- Pairs with: ship-local

## What it is

A skill built into Claude Code: watch the branch PR and handle CI failures, conflicts and review comments.

## What it does

Watches your open GitHub pull request in the session and pushes fixes for review feedback and failing checks, without the review that /ship runs first. `/steward stop` ends the watch. It never merges.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/ship-command).

## Notes

- Documented as `/steward [pr] [+bot]` (alias `/ship:steward`). Only a line the user types starts it. The watch lasts up to 7 days.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
