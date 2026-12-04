# to-spec

- Kind: skill
- Name: to-spec
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill to-spec
- Provided by: user
- Invocation: auto
- Area tags: planning, documentation
- Stack: any
- Use when: a conversation has settled what to build and you want it written up as a spec in the issue tracker, without another interview.
- Pairs with: grill-with-docs, to-tickets, domain-modeling

## What it is

A skill that turns the current conversation and codebase understanding into a spec and publishes it to the project issue tracker.

## What it does

- Does not interview: it synthesises what was already discussed.
- Explores the repo, uses the glossary vocabulary, respects ADRs, and proposes the fewest test seams (ideally one) for the user to confirm.
- Writes the spec from a fixed template: problem, solution, user stories, implementation decisions, testing decisions, out of scope, notes.
- Publishes it with the `ready-for-agent` label.

## Install

`npx skills add mattpocock/skills --skill to-spec` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/engineering/to-spec`. Not in the local lock file; the skill exists in the repo tree.
- Expects the tracker and label setup from `/setup-matt-pocock-skills` (a separate skill in the same repo, run once per repo).
- Writes to an external tracker.
