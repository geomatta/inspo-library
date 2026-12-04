# skills:audit-solution-health

- Kind: skill
- Name: skills:audit-solution-health
- Part of: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: review, security, workflow
- Stack: node
- Use when: you want a periodic dependency and integration health check: outdated, vulnerable, deprecated packages, licences, runtime end-of-life, shutting-down APIs.
- Pairs with: skills:audit-security, skills:audit-all, skills:check-node-toolchain

## What it is

A periodic health check of a solution's dependencies and external integrations. It remembers each run and reports what changed.

## What it does

- Checks npm and NuGet packages: outdated majors, vulnerable (also transitive), deprecated or archived upstream
- Lists every installed package's licence with compatibility flags (AGPL, GPL, source-available, missing)
- Checks runtime and framework end-of-life (Node, .NET, Umbraco, Next.js) and the NuGet sources in NuGet.config
- Checks external APIs the code calls for deprecation or sunset headers and shutdown notices

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-solution-health`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Covers npm and NuGet; other ecosystems are covered by audit-security's dependency scan.
