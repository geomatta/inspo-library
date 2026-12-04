# skills:audit-seo

- Kind: skill
- Name: skills:audit-seo
- Part of: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: seo, review
- Stack: any
- Use when: you want an SEO, content or GEO (AI search) audit of a whole website.
- Pairs with: skills:plan-geo, skills:audit-all, skills:audit-launch

## What it is

A site-wide SEO and GEO audit skill for any stack, on public or local URLs.

## What it does

- Checks titles, descriptions, Open Graph, sitemap and robots.txt consistency, canonical, hreflang, broken links and redirect chains
- Validates structured data (JSON-LD parse errors, schema.org and Google rich-result properties, JSON-LD only JavaScript adds)
- Gives a GEO readiness score: AI crawler rules, CDN/WAF access for AI bots, JavaScript-only text, llms.txt, entity markup, dates and authors, answer structure
- `--geo` for a client GEO audit, `--schema-only` to validate one page's JSON-LD

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-seo`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
