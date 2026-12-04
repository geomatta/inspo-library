# run

- Kind: skill
- Name: run
- Source: https://code.claude.com/docs/en/skills
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: auto
- Area tags: testing, workflow
- Stack: any
- Use when: you are asked to run, start or screenshot the app, or to confirm a change in the real app.
- Pairs with: 

## What it is

A skill built into Claude Code: launch and drive the project's app to see a change working.

## What it does

Launches and drives the project's app to confirm a change works in the real app, not only in tests. It first looks for a project skill that covers launching, otherwise falls back to patterns per project type (CLI, server, TUI, Electron, browser, library).

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/skills).

## Notes

- Documented as a bundled skill. `/run-skill-generator` writes a per-project launch skill for it.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
