# skills:audit-fix

- Kind: skill
- Name: skills:audit-fix
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: workflow, agents, git
- Stack: any
- Use when: an audit-all run or plan-geo plan exists and you want its tasks fixed by subagents.
- Pairs with: skills:audit-all, skills:plan-geo

## What it is

A fixing skill. It reads the fix plan of an audit-all or plan-geo run and hands each task to a subagent.

## What it does

- Reads fix/TODO.md, tasks.json and fix/tasks/*.md, then asks once for approval
- Runs one subagent per task with the model the plan suggests, in parallel rounds
- Gives each agent its own git worktree and branch; agents commit locally and never push
- Has security and blocker fixes independently reviewed; a person merges

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-fix`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Creates branches and worktrees by design; check this against any project rule that forbids new branches.
- Not for running the audits themselves (use audit-all).
