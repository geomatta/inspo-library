# frontend-design

- Kind: skill
- Name: frontend-design
- Source: https://github.com/anthropics/skills/tree/main/skills/frontend-design
- Author: Anthropic
- License: Apache-2.0
- Added: 2026-12-03
- Install: /plugin marketplace add anthropics/skills, then /plugin install example-skills@anthropic-agent-skills
- Provided by: user
- Invocation: auto
- Area tags: design, frontend, typography
- Stack: any
- Use when: you build a new UI or reshape an existing one and want a distinctive visual direction (palette, type, layout) instead of templated defaults.
- Pairs with: design-taste-frontend

## What it is

A design-guidance skill for web UI. It sets the agent up as a design lead who makes opinionated, subject-specific choices and avoids cliche or template looks.

## What it does

- Grounds the design in the real subject, audience and primary job; confirms them when the brief is silent.
- Treats the hero as the most characteristic thing in the subject's world, not a default big-number-plus-gradient.
- Pushes deliberate typography: one or two clearly distinct families, a clear type scale, type as an active design element.
- Asks for deliberate palette and layout choices and allows aesthetic risk when justified.

## Install

In Claude Code: `/plugin marketplace add anthropics/skills`, then `/plugin install example-skills@anthropic-agent-skills` (the `example-skills` plugin lists `frontend-design`).

## Notes

- Not in the local skill lock file; source identified from the `anthropics/skills` repo marketplace. The local copy is in `~/.claude/skills/frontend-design` with an Apache-2.0 `LICENSE.txt`, and its text may be newer or older than the repo copy.
- The plugin install adds the other example skills too.
