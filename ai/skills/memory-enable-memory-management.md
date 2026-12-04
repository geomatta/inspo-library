# memory:enable-memory-management

- Kind: skill
- Name: memory:enable-memory-management
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install memory --marketplace madsstoumann/agent-17
- Provided by: memory
- Invocation: auto
- Area tags: agents, documentation, workflow
- Stack: any
- Use when: you want to set up, audit or clean up memory and context for a project's AI agents, CLAUDE.md or AGENTS.md is too long, or you want agents to learn from past sessions.
- Pairs with: writing-for-agents

## What it is

A memory-management skill for a project's AI agents. It measures what the agents load at every start and what they remember, then sets up a leaner structure after one approval.

## What it does

- Measures always-loaded instructions (CLAUDE.md, AGENTS.md, .claude/rules), the memory store (MEMORY.md and notes), skills and docs
- Finds stale and moved paths, built plans, orphan and duplicate memories, an index past its load limit and procedures that should be skills
- After one approval adds frontmatter and a lean index, in-band memory rules, snapshots with hash-before-write, a slimmer CLAUDE.md and new skills
- Sets up a weekly "dreaming" pass that reviews past sessions and proposes memory changes for a person to accept
- Flags: `--audit-only` (measure only), `--dream` (review pass), `--lint` (errors for a hook or CI)

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install memory@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins and add **memory**. The skill runs as `/memory:enable-memory-management`.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `memory`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Changes files after one approval; use `--audit-only` first to just measure.
