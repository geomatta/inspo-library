# ship-local

- Kind: skill
- Name: ship-local
- Source: https://code.claude.com/docs/en/ship-command
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: user-only
- Area tags: git, workflow
- Stack: any
- Use when: you type /ship to take a branch to a reviewed, green PR.
- Pairs with: steward, code-review

## What it is

A skill built into Claude Code: commit, push and open a pull request, then watch it (typed as /ship).

## What it does

Commits and pushes your work where it can, opens a GitHub pull request if the branch has none, reviews the change, then watches the PR in the session and pushes fixes for review feedback and failing checks. `/ship stop` ends the watch. It never merges.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/ship-command).

## Notes

- Documented as `/ship [level] [pr] [+bot]`; the skill list names it ship-local. Only a line the user types starts it; the model must not call it. The watch lasts up to 7 days.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
