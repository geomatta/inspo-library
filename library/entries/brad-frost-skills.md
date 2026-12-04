# Brad Frost's agent skills

- URL: https://github.com/bradfrost/skills
- Added: 2026-12-03
- Kind: skill, site
- Field: design, ai
- Purpose: usable, knowledge
- Topic: design-systems, ai-workflows
- Tech tags: agent-skills, design-tokens
- License: MIT

## What it is

A public collection of agent skills (plain folders with a `SKILL.md`) by Brad Frost. They cover design systems, product design, healthier AI habits and hard questions, and grew out of his courses (AI & Design Systems, Subatomic on design tokens, Atomic Design Certification). Install with `npx skills add bradfrost/skills -g -a claude-code`, then run `/setup-brad-frost-skills`.

Skill groups:

- **Design and development**: `ds-inspection` (10-station design-system inspection), `ds-ai-rails` (how AI uses your real design system, and what happens when it does not cover a need), `ds-token-architecture` (checks tokens against a three-tier ladder, or builds one), `ds-adoption-plan`, `ds-ascii` (ASCII page sketch mapped to real components), `product-inspection`, `vibe-killer` (rebuilds a vibe-coded page from the system's components and tokens), `product-to-storybook`, `storybook-to-product`.
- **Mental health**: `limits-setup`, `limits-sessions`, `limits-quiet-hours`, `limits-endings`, `limits-energy` (limits on AI use, some enforced by hooks).

## Why it is good

- Turns design-system practice into repeatable agent workflows with clear outputs.
- Each finding links back to a specific lesson, so the skill teaches as it checks.
- The limits skills show how to wire a plain-language setup interview into hooks.

## Technique

- Skills as folders with a `SKILL.md`; the folder name is the command.
- Three-tier token architecture as a checklist the agent can test a codebase against.
- Setup skill that finds the installed skills and runs only the setup each needs.

## When to use it

- Reference when shaping this library's own token rules (`src/styles/theme.css`) and the `use` command's token mapping.
- Reference for writing skills and a setup flow (relevant to the `inspo` skill).

## Related

- None yet.

## Linked component

- None. Not a visual piece.
