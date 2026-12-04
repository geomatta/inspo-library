# find-skills

- Kind: skill
- Name: find-skills
- Source: https://github.com/vercel-labs/skills
- Author: vercel-labs
- License: MIT
- Added: 2026-12-03
- Install: npx skills add vercel-labs/skills --skill find-skills
- Provided by: user
- Invocation: auto
- Area tags: workflow, research, agents
- Stack: any
- Use when: you ask "how do I do X", "is there a skill for X", or want to extend the agent with an installable skill.
- Pairs with: none

## What it is

A discovery skill for the open agent skills ecosystem. It teaches the agent to search for installable skills with the Skills CLI (`npx skills`) and offer to install a match.

## What it does

- Identifies the domain and task behind a request.
- Checks the skills.sh leaderboard first for well-known skills.
- Runs `npx skills find [query]` (optionally scoped with `--owner`) when the leaderboard does not cover it.
- Presents matching skills with the install command (`npx skills add <package>`).
- When nothing matches, says so and offers to do the task directly or to create a skill with `npx skills init`.

## Install

`npx skills add vercel-labs/skills --skill find-skills`. The Skills CLI needs Node.

## Notes

- Source repo and MIT license verified on GitHub (`vercel-labs/skills`, folder `skills/find-skills`; matches the local skill lock entry).
- The exact `--skill find-skills` line is not printed in the repo README; it follows the CLI pattern `npx skills add <owner/repo> --skill <name>` shown there for other skills.
- Installing skills found this way always needs the user's approval.
