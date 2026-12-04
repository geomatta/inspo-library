# superpowers-verification-before-completion

- Kind: skill
- Name: superpowers:verification-before-completion
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: testing, workflow
- Stack: any
- Use when: you are about to claim work is complete, fixed or passing, or before committing or opening a PR.
- Pairs with: superpowers:test-driven-development, superpowers:finishing-a-development-branch

## What it is

A skill with an iron law: no completion claims without fresh verification evidence.

## What it does

- Gate: identify the proving command, run it fresh and in full, read output and exit code, then claim.
- Table of claims against what really proves them (tests, linter, build, bug fix, agent success).
- Red flags: words like "should", "probably", "seems to".
- Treats earlier runs and agent reports as insufficient.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Cheap and relevant to every project.
