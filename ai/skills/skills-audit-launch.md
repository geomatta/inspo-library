# skills:audit-launch

- Kind: skill
- Name: skills:audit-launch
- Part of: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: review, performance, seo, security, testing
- Stack: any
- Use when: a site is about to go live or just launched and needs a go-live check on a dev, staging or production URL.
- Pairs with: skills:audit-all, skills:audit-seo, skills:audit-a11y

## What it is

A pre-launch audit skill. It automates the manual round of PageSpeed Insights, securityheaders.com, validators and MDN Observatory.

## What it does

- Runs Lighthouse and checks security headers, validators, robots, sitemap and canonical
- Checks redirects, soft 404s, TLS, DNS, SPF/DMARC and HSTS preload status
- Checks exposed files, caching, cookies and trackers, broken links and mixed content
- Checks share previews and icons; can re-check after fixes or compare with an earlier audit

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-launch`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Works on public and local (self-signed) URLs, any stack. Optional env vars: PSI_API_KEY, AUDIT_HEADERS, SECURITYHEADERS_API_KEY.
