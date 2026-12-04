# skills:audit-infra

- Kind: skill
- Name: skills:audit-infra
- Part of: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: infrastructure, security
- Stack: any
- Use when: you want domain, DNS, mail authentication, TLS or certificate hygiene checked.
- Pairs with: skills:audit-all, skills:audit-launch, skills:audit-security

## What it is

An infrastructure audit skill for a domain. Passive and read-only.

## What it does

- Checks domain expiry, transfer lock, name servers, SOA, DNSSEC, CAA and dangling CNAMEs
- Checks mail authentication in depth: MX, SPF includes and the 10-lookup limit, DMARC, DKIM key sizes, MTA-STS, TLS-RPT, BIMI
- Checks TLS per endpoint and IP, CDN, HTTP/3 and the HSTS preload list
- Lists subdomains from Certificate Transparency logs

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-infra`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Not for redirects, headers or caching (audit-launch).
