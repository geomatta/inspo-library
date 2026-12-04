# learn-taste

- Kind: skill
- Name: learn-taste
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-04
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: user-only
- Area tags: workflow, design, documentation
- Stack: any
- Use when: a session ends and you corrected the agent's design choices (values, tokens, motion, spacing) and want those corrections kept as rules, so the next agent does not repeat the mistake.
- Pairs with: ask-emil, emil-design-eng

## What it is

A skill that turns a session's design corrections into rules, each with its reason, written where the next agent reads them: a `DESIGN.md`, a project skill or a lint check.

## What it does

- Reads the session (and earlier transcripts you name) for five kinds of signal: explicit corrections, silent edits to files the agent wrote, repeated nudges ("smaller", "still too big"), reverts and rejections, and confirmed non-obvious choices.
- Filters them: skips one-offs, rewrites a rule that already existed but failed, shows conflicts for you to settle, and flags violations that code can check.
- Generalizes each to the narrowest level that would stop the mistake on a different component, and asks for the why. A reason it infers is marked inferred and needs your confirmation.
- Proposes every rule and writes only what you approve. A lint rule, token restriction or test is preferred over a sentence in a long file.
- Never changes component code and never adds a rule you did not express.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole set from the repo README. Skill path in the repo: `skills/learn-taste/SKILL.md`. Plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski`.

## Notes

- Read from the repo's `SKILL.md`. The frontmatter sets `disable-model-invocation: true`, so you call it yourself (`/learn-taste`) at the end of a session, before you clear it.
- Listed on https://aiforui.dev/skills but not installed on the machine this library was built on.
