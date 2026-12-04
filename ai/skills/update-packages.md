# update-packages

- Kind: skill
- Name: update-packages
- Source: local
- Author: George Matta
- License: not stated
- Added: 2026-12-03
- Install: copy the skill folder to ~/.claude/skills/update-packages
- Provided by: user
- Invocation: user-only
- Area tags: workflow, testing, git
- Stack: node, typescript
- Use when: you want a project's dependencies brought current and the breakage fixed, by hand or on a schedule.
- Pairs with: none

## What it is

The user's own skill, kept locally and not published. It updates a project's packages on the current branch, fixes what breaks and writes a short report.

## What it does

- Detects the package manager from the lockfile and honours the release-age rule and the project's dependency rules.
- Records a typecheck, lint and build baseline first.
- Updates patch and minor changes together and majors one at a time; keeps pinned versions.
- Reads changelogs to fix breakage, reverts a package after two failed rounds, and asks before design-level major updates.
- Reports updated, fixed, held and proposed exclude changes; ends scheduled runs with one visible success line.

## Install

Copy the skill folder to `~/.claude/skills/update-packages`.

## Notes

- Own skill of the user, local only; no public repo, so no web verification.
- Leaves changes uncommitted; no branches, commits or pushes unless asked.
