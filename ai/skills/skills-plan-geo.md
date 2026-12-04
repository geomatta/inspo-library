# skills:plan-geo

- Kind: skill
- Name: skills:plan-geo
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: seo, planning, documentation
- Stack: any
- Use when: you want to know what structured data and content to add so AI answer engines (ChatGPT, Perplexity, Gemini, AI Overviews) understand and quote a site.
- Pairs with: skills:audit-seo, skills:audit-all, skills:audit-fix

## What it is

The follow-up to a GEO audit. It proposes work and gives no verdict.

## What it does

- Reads the site's pages and works out each page template
- Drafts JSON-LD (Organization, WebSite, Article, Product, Service, Event, FAQPage, BreadcrumbList) from the pages' own text and checks every value is on the page
- Maps the questions people ask in the site's field to the pages that answer them and writes content briefs for gaps
- Writes proposals.md and a fix plan; on request sample pages for Google's Rich Results Test or validator.schema.org

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:plan-geo`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
