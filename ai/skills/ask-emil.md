# ask-emil

- Kind: skill
- Name: ask-emil
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-04
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: user-only
- Area tags: workflow, design, frontend
- Stack: any
- Use when: you are unsure which of Emil Kowalski's skills fits your situation, or you want the order to run them in for a new build, a fix or an upkeep pass.
- Pairs with: prototype, animate, review-animations, learn-taste

## What it is

A router skill over the skills in the `emilkowalski/skills` repo. It reads the target skill's own `SKILL.md` before it recommends anything, then names one skill (or one short sequence) for the situation, with a one-sentence reason and the next skill to reach for.

## What it does

Maps UI work to a main flow from idea to ship:
- Not sure how it should look or feel: `prototype`.
- Build: `pick-ui-library`, `animate`, `choreograph`, `gestures`, `animate-expo` or `ask-sonner`, depending on what moves.
- Try to break it: `break-ui`, `review-animations`, `mobile-native`, `animation-performance`, `fix-layout-shift`.
- Learn from the session: `learn-taste`.

Also covers upkeep on an existing codebase (`improve-animations`, `find-animation-opportunities`, `remove-animations`), reference skills (`emil-design-eng`, `apple-design`, `animation-vocabulary`) and the standalone `write-swift`. Ends with a table of common phrases ("it stutters", "it doesn't follow my finger") and the skill for each.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole set from the repo README. Skill path in the repo: `skills/ask-emil/SKILL.md`. Plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).

## Notes

- Read from the repo's `SKILL.md`. The frontmatter sets `disable-model-invocation: true`, so you call it yourself (`/ask-emil`); the agent does not pick it on its own.
- Listed on https://aiforui.dev/skills but not installed on the machine this library was built on.
