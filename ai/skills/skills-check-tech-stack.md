# skills:check-tech-stack

- Kind: skill
- Name: skills:check-tech-stack
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: research, frontend
- Stack: any
- Use when: you want to know what a website is built with: CMS, framework, libraries and versions, hosting, CDN, analytics, consent tool.
- Pairs with: skills:audit-all, skills:audit-launch

## What it is

A lookup skill that tells what one or more websites are built with, with evidence for every finding. It gives no verdict.

## What it does

- Detects CMS, framework, JavaScript libraries and versions, hosting, CDN and web server
- Detects analytics, tag manager, trackers and consent tools
- Checks library versions against npm and reports what changed since the last run
- Takes one URL or a list, for competitor comparison; `--pages N` reads more pages

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:check-tech-stack`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Not for pre-launch audits (audit-launch) or security reviews (audit-security).
