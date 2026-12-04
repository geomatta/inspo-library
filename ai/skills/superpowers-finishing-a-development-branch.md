# superpowers-finishing-a-development-branch

- Kind: skill
- Name: superpowers:finishing-a-development-branch
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: git, workflow
- Stack: any
- Use when: implementation is complete and tests pass, and you must decide how to integrate the work.
- Pairs with: superpowers:using-git-worktrees, superpowers:verification-before-completion

## What it is

A skill for wrapping up a branch: verify tests, detect the environment, present integration options, execute the choice and clean up.

## What it does

- Runs the full test suite first and stops if it fails.
- Detects a normal repo or a linked worktree.
- Confirms the base branch before merging.
- Presents the options and executes the chosen one.
- Cleans up the worktree when it created it.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Merging or pushing needs the human's explicit choice; check your project's commit and push rules first.
