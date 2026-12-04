# superpowers-diagnosing-superpowers

- Kind: skill
- Name: superpowers:diagnosing-superpowers
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: debugging, workflow
- Stack: any
- Use when: a superpowers session went wrong (repeated work, ignored plans, a skill that did not fire, too slow or too expensive) or you want a bug report for the superpowers maintainers.
- Pairs with: superpowers:systematic-debugging

## What it is

A skill for sessions that went wrong. It pins down what happened in a past or current session by reading the transcripts on disk, and reports with evidence. It reports; it does not diagnose superpowers itself.

## What it does

- Intake: asks one question at a time until the problem is a precise statement.
- Locates the session and subagent transcripts and verifies the paths.
- Every finding cites path:line; every number comes from the transcript or a command.
- Can build a bundle for a superpowers bug report.
- Works on any harness.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Narrow, maintenance-oriented; relevant only when you use superpowers heavily.
