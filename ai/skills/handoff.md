# handoff

- Kind: skill
- Name: handoff
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill handoff
- Provided by: user
- Invocation: auto
- Area tags: workflow, agents
- Stack: any
- Use when: a session is ending or too long and another agent must continue the work in a fresh context.
- Pairs with: to-spec, to-tickets, ask-matt

## What it is

A skill that compacts the current conversation into a handoff document for a fresh agent.

## What it does

- Writes one summary document to the OS temp directory, not the workspace.
- Adds a "suggested skills" section naming the skills the next agent should load.
- References specs, plans, ADRs, issues, commits and diffs by path or URL instead of copying them.
- Redacts secrets and personal data; an optional argument says what the next session is for.

## Install

`npx skills add mattpocock/skills --skill handoff` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/productivity/handoff`. Not in the local lock file; the skill exists in the repo tree.
- Used in the `ask-matt` flow to move to and from a prototype session.
