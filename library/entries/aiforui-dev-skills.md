# AI for UI: skills

- URL: https://aiforui.dev/skills
- Added: 2026-12-03
- Kind: skill, site
- Field: ai, design, tech
- Purpose: usable, knowledge
- Topic: ai-workflows, motion, interaction, mobile
- Tech tags: agent-skills, npx-skills, Expo, Sonner
- License: not stated on the page (described as free and open source; the repo licence was not checked)

## What it is

A catalog page by Emil Kowalski listing 20 free skills that teach AI agents to build better interfaces. Source repo: github.com/emilkowalski/skills. Install with `npx skills@latest add emilkowalski/skills`. The page lists skills only, no MCPs. It also shows three workflows that chain skills: Build Something New, Fix an Existing App, Build for Mobile.

Skill names (first 15 of 20): animation-vocabulary, pick-ui-library, prototype, ask-emil, emil-design-eng, animate, choreograph, apple-design, gestures, mobile-native, animation-performance, break-ui, fix-layout-shift, review-animations, find-animation-opportunities. Remaining 5: improve-animations, remove-animations, animate-expo, ask-sonner, learn-taste.

## Why it is good

- Splits motion and UI craft into small single-purpose skills with plain one-line descriptions.
- Workflows show which skills to chain for a new build, a fix or a mobile build.
- Includes review and removal skills, not only build skills.

## Technique

- Each skill is a command (`/animate`, `/gestures`); a router skill (`ask-emil`) points to the right one.
- A `learn-taste` skill turns user corrections into rules for later agents.

## When to use it

- Reference when shaping this library's own `inspo` skill set and its motion and mobile rules.
- Source of skill names for a later AI section.

## Related
- Documented from this page: 21 skills from `emilkowalski/skills` under `ai/skills/` (the 20 listed on the page, plus `write-swift`, which the repo has but the page does not list).
- [brad-frost-skills](brad-frost-skills.md): another agent-skills collection.

## Linked component

- None. Not a visual piece.
