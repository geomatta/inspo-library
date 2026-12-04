# skills:audit-all

- Kind: skill
- Name: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: review, workflow, a11y, seo, security, performance
- Stack: any
- Use when: you want the full audit of a site and its repos in one run, with one combined report and PDF.
- Pairs with: skills:audit-fix, skills:audit-launch, skills:audit-a11y, skills:audit-seo, skills:audit-security

## What it is

The umbrella audit skill. It runs the other audits on a live URL and on one or more repos and combines the results.

## What it does

- Runs audit-launch, audit-a11y, audit-seo, audit-eco, audit-privacy, audit-infra and audit-security (site mode) on the URL
- Runs audit-security and audit-solution-health on the repos
- Writes a combined report.md and a typeset report.pdf with a verdict and a ranked "fix first" list
- Writes a fix plan (fix/TODO.md plus one agent-ready prompt per task, each with a suggested model) for audit-fix
- Can also combine existing audit reports into one; `--geo` makes it a client GEO audit

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-all`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Long run: runs many audits in sequence.
