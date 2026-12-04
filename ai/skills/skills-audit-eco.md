# skills:audit-eco

- Kind: skill
- Name: skills:audit-eco
- Part of: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: sustainability, performance
- Stack: any
- Use when: you want a website's carbon footprint, page weight or green-hosting status and what to cut first.
- Pairs with: skills:audit-all, skills:audit-launch

## What it is

A sustainability audit skill. It measures real page loads in headless Chrome and estimates CO2 per page view.

## What it does

- Applies the Sustainable Web Design model v4 (as CO2.js) and gives an A+ to F rating
- Reports page weight and whether the site is on green hosting
- Lists what to cut first (video, images, fonts, JavaScript, third parties)
- Optional country grid and a yearly estimate from page views
- Can re-check after a slimming pass

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-eco`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Runs headless Chrome and scripts on the live site; writes report.md and JSON to the report folder (AUDIT_OUT_DIR, default Downloads). Report only.
