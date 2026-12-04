# skills:audit-security

- Kind: skill
- Name: skills:audit-security
- Part of: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: security, review
- Stack: any
- Use when: you want a security review of a repo (secrets, vulnerable dependencies, injection) or a passive security check of a live URL.
- Pairs with: skills:audit-all, skills:audit-infra, skills:audit-solution-health

## What it is

A security audit skill with a code mode for a repo and a site mode for a live URL. Report only.

## What it does

- Finds committed secrets (also in git history) and known-vulnerable dependencies from any lockfile via OSV
- Finds XSS sinks, SQL, command and template injection, SSRF, open redirects, path traversal, weak crypto, JWT and CORS mistakes, unsafe deserialisation
- Flags GitHub Actions risks such as pull_request_target and script injection
- Site mode: security headers, cookie flags, CORS, HTTPS redirects, exposed files, security.txt and blocklists, passive only

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-security`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Not for a single diff (use /security-review), a pre-launch URL check (audit-launch), TLS/DNS/mail (audit-infra) or package upkeep (audit-solution-health).
