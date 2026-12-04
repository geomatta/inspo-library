# writing-for-agents

- Kind: skill
- Name: writing-for-agents
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill writing-for-agents
- Provided by: user
- Invocation: auto
- Area tags: writing, documentation, agents
- Stack: any
- Use when: you create or edit a skill, `AGENTS.md` or `CLAUDE.md`.
- Pairs with: caveman, grill-me

## What it is

A reference skill for writing any document an agent consumes: skills, `AGENTS.md` / `CLAUDE.md`, and docs reached by a pointer.

## What it does

- Teaches the writing levers that make an agent take the same process every run.
- Covers context pointers.
- Points to `SKILL-MECHANICS.md` (frontmatter, invocation choice, router skills) when the document is a skill.

## Install

`npx skills add mattpocock/skills --skill writing-for-agents` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/productivity/writing-for-agents`. Verified from the local lock file (`mattpocock/skills`, installed 2026-11-06) and the repo tree.
- The local `SKILL.md` has no `disable-model-invocation` flag, so it is auto.
