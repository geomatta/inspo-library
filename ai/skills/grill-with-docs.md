# grill-with-docs

- Kind: skill
- Name: grill-with-docs
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill grill-with-docs
- Provided by: user
- Invocation: auto
- Area tags: planning, documentation, workflow
- Stack: any
- Use when: you work in a repo and want the interview to also leave a glossary and ADRs behind.
- Pairs with: grilling, domain-modeling, to-spec

## What it is

A variant of `grill-me` for repos. It runs the same interview and writes the decisions down as project docs as they settle.

## What it does

- Thin skill: its body tells the agent to call the `grilling` and `domain-modeling` skills.
- `grilling` runs the interview; `domain-modeling` keeps `GLOSSARY.md` and ADRs up to date.
- The main flow in `ask-matt` starts here whenever a working directory exists.

## Install

`npx skills add mattpocock/skills --skill grill-with-docs` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/engineering/grill-with-docs`. Not in the local lock file; the skill exists in the repo tree.
- Needs `grilling` and `domain-modeling` installed.
- Writes files (glossary, ADRs) into the repo.
