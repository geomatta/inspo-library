# superpowers-test-driven-development

- Kind: skill
- Name: superpowers:test-driven-development
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: testing, workflow
- Stack: any
- Use when: you implement any feature or bugfix, before writing implementation code.
- Pairs with: superpowers:systematic-debugging, superpowers:verification-before-completion

## What it is

A TDD skill with an iron law: no production code without a failing test first.

## What it does

- Red, green, refactor: write the failing test, watch it fail, write minimal code, stay green.
- Code written before the test is deleted and redone from the test.
- Exceptions (throwaway prototypes, generated code, config) are agreed with the human.
- Treats "skip TDD just this once" as rationalization.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Projects without an automated test suite cannot follow it as written.
