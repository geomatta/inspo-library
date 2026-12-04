# loop

- Kind: skill
- Name: loop
- Source: https://code.claude.com/docs/en/scheduled-tasks
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: auto
- Area tags: workflow, agents
- Stack: any
- Use when: you want to poll a status or repeat a task on an interval in the open session.
- Pairs with: schedule

## What it is

A skill built into Claude Code: run a prompt or slash command on a recurring interval.

## What it does

Runs a prompt repeatedly while the session stays open. Omit the interval and Claude self-paces; omit the prompt and it runs a built-in maintenance prompt or your `loop.md`. Example: `/loop 5m check if the deploy finished`.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/scheduled-tasks).

## Notes

- Documented as a bundled skill. Runs only while the session is open; use schedule for cloud runs. Not for one-off tasks.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
