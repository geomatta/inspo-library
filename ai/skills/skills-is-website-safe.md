# skills:is-website-safe

- Kind: skill
- Name: skills:is-website-safe
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: security, research
- Stack: any
- Use when: someone asks whether a website or link is safe, real or a scam (phishing, lookalike domain, too-good-to-be-true shop).
- Pairs with: skills:audit-security

## What it is

A scam and phishing check skill for one website or link. It gives a verdict with the red flags.

## What it does

- Checks what the name imitates (lookalike or spoofed domains) and what the page asks for
- Checks phishing blocklists, domain and certificate age, history, popularity and Trustpilot
- Gives a verdict with the red flags

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:is-website-safe`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Optional keys for blocklist lookups: GOOGLE_SAFE_BROWSING_KEY, URLHAUS_AUTH_KEY, VIRUSTOTAL_API_KEY, URLSCAN_API_KEY; without them only the keyless OpenPhish feed is checked.
