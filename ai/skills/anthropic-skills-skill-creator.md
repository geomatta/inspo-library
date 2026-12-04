# anthropic-skills:skill-creator

- Kind: skill
- Name: anthropic-skills:skill-creator
- Source: https://github.com/anthropics/skills/tree/main/skills/skill-creator
- Author: Anthropic
- License: Apache-2.0
- Added: 2026-12-03
- Install: /plugin marketplace add anthropics/skills  then  /plugin install example-skills@anthropic-agent-skills
- Provided by: anthropic-skills
- Invocation: auto
- Area tags: agents, workflow, documentation
- Stack: any
- Use when: you want to create, edit or optimize a skill, run evals on it, benchmark it, or tune its description for better triggering.
- Pairs with: writing-for-agents

## What it is

Anthropic's skill for authoring skills.

## What it does

Guides skill creation from intent to draft. Edits existing skills, runs evals and benchmarks with variance analysis, and optimizes a skill's description so it triggers correctly. The folder includes agents, eval-viewer, references and scripts.

## Install

In Claude Code run `/plugin marketplace add anthropics/skills`, then `/plugin install example-skills@anthropic-agent-skills`. The `example-skills` plugin bundles skill-creator with other example skills (algorithmic-art, mcp-builder, webapp-testing and more). Claude apps (paid plans) ship these skills built in.

## Notes

- Verified from the repo README and `.claude-plugin/marketplace.json` (plugin `example-skills`, marketplace `anthropic-agent-skills`).
- Licence: the skill folder ships `LICENSE.txt` (Apache License 2.0).
