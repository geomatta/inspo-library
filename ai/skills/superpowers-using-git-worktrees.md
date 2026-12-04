# superpowers-using-git-worktrees

- Kind: skill
- Name: superpowers:using-git-worktrees
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: git, workflow
- Stack: any
- Use when: you start feature work that needs isolation from the current workspace, or before executing an implementation plan.
- Pairs with: superpowers:finishing-a-development-branch, superpowers:executing-plans

## What it is

A skill that ensures work happens in an isolated workspace, using native harness worktree tools first and a git worktree fallback.

## What it does

- Step 0: detects existing isolation (linked worktree, submodule guard).
- Prefers the platform's native worktree tool.
- Falls back to manual git worktrees.
- Then runs project setup.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- It creates a branch through the worktree; check your project's branch rules before using it.
