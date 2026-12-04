# skills:audit-a11y

- Kind: skill
- Name: skills:audit-a11y
- Part of: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: a11y, testing, review
- Stack: any
- Use when: you need an accessibility audit (WCAG 2.2 AA, EN 301 549, European Accessibility Act) of a live or local URL.
- Pairs with: skills:audit-all, skills:audit-fix, skills:audit-launch

## What it is

An accessibility audit skill. One script opens the site in headless Chrome and checks a sample of pages the way an auditor's tool pass would.

## What it does

- Runs axe-core and HTML_CodeSniffer over a sample of pages
- Walks the site keyboard-only for traps, hidden or covered focus and skip links
- Checks colour contrast, reflow at 320 px and text spacing
- Maps every finding to WCAG criteria and EN 301 549 clauses
- Writes report.md, report.json and a fix-plan draft

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-a11y`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Not a substitute for a screen reader test; needs a running site, not code only.
- Runs headless Chrome and scripts on the live site; writes report.md and JSON to the report folder (AUDIT_OUT_DIR, default Downloads). Report only.
