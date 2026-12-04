# to-tickets

- Kind: skill
- Name: to-tickets
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill to-tickets
- Provided by: user
- Invocation: auto
- Area tags: planning, workflow
- Stack: any
- Use when: you have a plan or spec and want it split into small tickets that each name what blocks them.
- Pairs with: to-spec, grill-with-docs, handoff

## What it is

A skill that breaks a plan, spec or conversation into tracer-bullet tickets, each declaring its blocking edges.

## What it does

- Cuts vertical slices through every layer; each fits one fresh context window and can be verified alone.
- Treats wide mechanical refactors separately, as expand, migrate and contract tickets.
- Shows the breakdown (title, blocked by, what it delivers) and iterates with the user until approved.
- Publishes one file per ticket locally (`.scratch/<feature>/issues/`) or one issue per ticket on a real tracker with native blocking links.

## Install

`npx skills add mattpocock/skills --skill to-tickets` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/engineering/to-tickets`. Not in the local lock file; the skill exists in the repo tree.
- Expects the tracker setup from `/setup-matt-pocock-skills`.
- Writes to an external tracker or to local files.
