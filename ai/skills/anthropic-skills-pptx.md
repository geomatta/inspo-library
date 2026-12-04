# anthropic-skills:pptx

- Kind: skill
- Name: anthropic-skills:pptx
- Source: https://github.com/anthropics/skills/tree/main/skills/pptx
- Author: Anthropic
- License: Apache-2.0
- Added: 2026-12-03
- Install: /plugin marketplace add anthropics/skills  then  /plugin install document-skills@anthropic-agent-skills
- Provided by: anthropic-skills
- Invocation: auto
- Area tags: documentation
- Stack: slides
- Use when: a .pptx or .potx file is input or output: slide decks, pitch decks, presentations, templates, speaker notes.
- Pairs with: anthropic-skills:docx

## What it is

Anthropic's skill for PowerPoint files.

## What it does

Creates, reads, edits, combines and splits .pptx and .potx files. Works with layouts, templates, speaker notes and comments. Triggers on any mention of decks, slides or presentations.

## Install

In Claude Code run `/plugin marketplace add anthropics/skills`, then `/plugin install document-skills@anthropic-agent-skills`. The `document-skills` plugin bundles docx, pdf, pptx and xlsx. Claude apps (paid plans) ship these skills built in.

## Notes

- Verified from the repo README and `.claude-plugin/marketplace.json` (plugin `document-skills`, marketplace `anthropic-agent-skills`).
- Licence: the skill folder ships `LICENSE.txt` (Apache License 2.0).
