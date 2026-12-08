# hallmark

- Kind: skill
- Name: hallmark
- Source: https://github.com/Nutlope/hallmark
- Author: Nutlope
- License: MIT
- Added: 2026-12-04
- Install: npx skills add nutlope/hallmark -g
- Provided by: user
- Invocation: auto
- Area tags: design, frontend, review, a11y
- Stack: html, css
- Use when: you ask an agent to build or design a new website or page and want it to look designed, not AI-generated; or you name Hallmark to redesign or audit an existing page (`/hallmark redesign <path>`, `/hallmark audit <path>`).
- Pairs with: frontend-design, design-taste-frontend, emil-design-eng

## What it is

A design skill for coding agents (Claude Code, Codex, Cursor, OpenCode). It builds self-contained HTML and CSS pages from a prompt, under a hard floor against AI-looking defaults, with one theme dealt from a catalog of fifty.

## What it does

- Pre-flight: reads the project (fonts, palette, framework, a locked `design.md`) and asks once for real material such as photos, screenshots and numbers. It invents none.
- Deals three themes that fit the prompt, deals the page's layout from its job, builds the hero alone and reviews it cold, then builds the rest.
- Runs `sloplint` in a real browser at eight widths, then a subagent reviews with fresh eyes. Gates come in three tiers: Floor (never ships broken), Reflex (defaults that need a reason to overrule) and Finish (craft detail, never blocks).
- Custom mode drops the themes and designs from your prompt alone, under the same rules.
- Redesign rebuilds an existing page and keeps its content and wiring; audit only reports.
- Picks from 755 openly licensed photos on Wikimedia Commons and credits each on the page.

## Install

`npx skills add nutlope/hallmark -g` (`-g` installs for every project; needs Node 18 or later). One harness only: add `--agent claude-code`. As a Claude Code plugin: `/plugin marketplace add nutlope/hallmark`, then `/plugin install hallmark@hallmark` (invoked as `/hallmark:hallmark`). Skill path in the repo: `skills/hallmark/SKILL.md`.

## Notes

- The browser checks (`sloplint --render`, screenshots) also need `npm i -g puppeteer-core` and Chrome; without them the static checks still run.
- Per its own `SKILL.md`, it never runs on an existing design unless you name Hallmark. If it does not fire on its own, say "use hallmark to build ...".
- Read from the repo README and `skills/hallmark/SKILL.md` (version 2.0.0). Photos keep their own licences (CC0, public domain, CC BY, CC BY-SA).
