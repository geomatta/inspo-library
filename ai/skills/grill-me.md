# grill-me

- Kind: skill
- Name: grill-me
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill grill-me
- Provided by: user
- Invocation: auto
- Area tags: planning, workflow
- Stack: any
- Use when: you want a plan, design or idea stress-tested by an interview before you build it, and there is no repo to keep notes in.
- Pairs with: grilling, grill-with-docs

## What it is

A thin entry skill from mattpocock/skills that starts a relentless interview about a plan or design.

## What it does

- Does nothing itself: its body only tells the agent to call the `grilling` skill.
- The interview comes from `grilling`: rounds of numbered questions, each with a recommended answer.
- Leaves no files behind; the repo README suggests it for non-code uses.

## Install

`npx skills add mattpocock/skills --skill grill-me` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/productivity/grill-me`. Frontmatter has `disable-model-invocation: false`.
- Needs the `grilling` skill installed too.
- Verified from the local skill lock file (`mattpocock/skills`) and the repo tree.
