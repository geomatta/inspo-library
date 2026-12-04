# ask-matt

- Kind: skill
- Name: ask-matt
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill ask-matt
- Provided by: user
- Invocation: auto
- Area tags: workflow, planning
- Stack: any
- Use when: you do not remember which skill or flow fits your situation.
- Pairs with: grill-with-docs, to-spec, to-tickets, handoff

## What it is

A router skill. It answers which skill or flow to use, across the skills in the mattpocock/skills repo.

## What it does

- Describes one main flow, idea to ship: grill, optional prototype detour via handoff, then spec and tickets or direct implementation, then code review and retro.
- Lists on-ramps, standalone skills and the vocabulary layer underneath.
- Covers context hygiene (keep grilling, spec and tickets in one window) and phase boundaries.
- Tells the agent to read a skill's own `SKILL.md` before recommending it.

## Install

`npx skills add mattpocock/skills --skill ask-matt` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/engineering/ask-matt`; an MIT licence file ships with the skill. Not in the local lock file; the skill exists in the repo tree.
- Names skills (`/implement`, `/tdd`, `/retro`, `/pr`) that live in the same repo but may not be installed here.
