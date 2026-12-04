# grilling

- Kind: skill
- Name: grilling
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill grilling
- Provided by: user
- Invocation: auto
- Area tags: planning, workflow
- Stack: any
- Use when: you want to stress-test a plan, decision or idea, or use a grill trigger phrase.
- Pairs with: grill-me, grill-with-docs, domain-modeling

## What it is

The interview primitive behind `grill-me` and `grill-with-docs`. It questions the user until both sides share one understanding of the plan.

## What it does

- Maps the plan as a design tree: every decision branches into the decisions that depend on it.
- Asks the whole frontier (all questions whose prerequisites are settled) in one round, numbered, each with a recommended answer worded so "yes" accepts it.
- Looks up facts itself (via a sub-agent) instead of asking the user; only decisions go to the user.
- Ends when no branch is left open, and waits for the user to confirm before acting.

## Install

`npx skills add mattpocock/skills --skill grilling` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/productivity/grilling`. Not in the local lock file; the skill exists in the repo tree and the local copy matches that source.
- Rarely called directly: `grill-me` and `grill-with-docs` call it.
