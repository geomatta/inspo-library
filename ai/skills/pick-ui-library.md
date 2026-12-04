# pick-ui-library

- Kind: skill
- Name: pick-ui-library
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: frontend, workflow
- Stack: react
- Use when: you start a frontend task that a library could solve (numbers, OTP input, charts, command menu, virtualization, drag and drop, toasts, state, styling) and want one trusted pick instead of a hand-rolled or abandoned package.
- Pairs with: ask-sonner, prototype

## What it is

A lookup skill with a curated, opinionated list of libraries per frontend task. Picks come from Emil Kowalski's own trusted set.

## What it does

Identifies the task behind the request, not the library the user named.
Checks package.json first and reuses a listed library already installed.
Recommends one library with a one-sentence reason (no menu) and can install and wire it up.
Says so explicitly when the task is outside the list.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole skill set (including `pick-ui-library`) from the repo README. Skill path in the repo: `skills/pick-ui-library/SKILL.md`.

## Notes

- Verified from the local skill lock file (`source: emilkowalski/skills`, GitHub) and the repo README (license: MIT per GitHub).
- Repo README also offers a plugin install: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced `/emil:<name>`).
- The description says it only runs when explicitly invoked, but frontmatter has `disable-model-invocation: false`, so Invocation is `auto`.
