# skills:check-node-toolchain

- Kind: skill
- Name: skills:check-node-toolchain
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: workflow, debugging
- Stack: node
- Use when: you want to check or update your local Node toolchain (nvm, Node versions, global npm packages, brew-installed pnpm/yarn/bun/deno).
- Pairs with: skills:audit-solution-health

## What it is

A local-machine check skill. It reports what is outdated in the Node setup and upgrades only what you approve.

## What it does

- Inspects nvm, installed Node versions, global npm packages, brew-installed pnpm/yarn/bun/deno and any stray system Node
- Reports what is outdated
- Upgrades only the items you approve

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:check-node-toolchain`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- The skill is written around nvm and brew; check its SKILL.md before use on Windows.
