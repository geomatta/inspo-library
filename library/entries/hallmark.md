# Hallmark: design skill for coding agents

- URL: https://www.usehallmark.com/
- Added: 2026-12-04
- Kind: skill, site
- Field: design, ai
- Purpose: usable, inspiration
- Topic: ai-workflows, art-direction, a11y
- Tech tags: agent-skills, npx-skills, sloplint, themes, HTML, CSS
- License: MIT (repo https://github.com/Nutlope/hallmark). Photos come from Wikimedia Commons, each under its own licence (CC0, public domain, CC BY, CC BY-SA), credited on the pages that use them. Created by Hassan and Youssef; the repo describes it as made by Together AI.

## What it is

A design skill for AI coding agents (Claude Code, Codex, Cursor, OpenCode) that builds pages that look designed, not generated. From a prompt it deals three themes out of fifty, lays the page out around what the visitor came to do, and lints the result in a real browser against the habits that read as machine-made. The landing page shows the skill's own output: a before and after comparison ("26 issues" against "0 issues"), a theme gallery with category filters, and example builds.

## Why it is good

- It names the tells of AI-looking design and checks for them: an eyebrow above every heading, tracked-capital labels, one coloured word in a headline, a hero that misses its screen, a form that says thanks without sending anything.
- Rules come in three tiers: a Floor that never ships broken (contrast, focus, reduced motion, invented facts, a broken phone layout), Reflex defaults that need a reason to overrule, and Finish checks that never block.
- Themes are materials (paper, type, colour, surfaces), not page plans, so two prompts in one theme make two different pages.
- The page demonstrates itself with two interactions: a draggable before and after divider and a draggable wheel of example builds.

## Technique

- A build runs in steps: read the project and ask once for real material (photos, numbers), deal three themes, build the hero alone and review it cold, then run a linter (`sloplint`) at eight widths and a fresh-context review.
- Each theme is one small file with a picture beside it; a build reads exactly one.
- `/hallmark redesign <path>` rebuilds an existing page and keeps its content and wiring; `/hallmark audit <path>` only reports.
- Install: `npx skills add nutlope/hallmark -g`. The browser checks also need `puppeteer-core` and Chrome.

## When to use it

- Building a new landing page or site with an agent and wanting it to avoid the generic look.
- Auditing or redesigning an existing page with a stated list of what is wrong.
- As a reference for writing design rules an agent can check automatically.

## Related

- [aiforui-dev-skills](aiforui-dev-skills.md): another set of design skills for agents.
- Documented from this page: the `hallmark` skill under `ai/skills/`.

## Linked component

none
