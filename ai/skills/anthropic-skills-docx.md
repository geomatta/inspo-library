# anthropic-skills:docx

- Kind: skill
- Name: anthropic-skills:docx
- Source: https://github.com/anthropics/skills/tree/main/skills/docx
- Author: Anthropic
- License: Apache-2.0
- Added: 2026-12-03
- Install: /plugin marketplace add anthropics/skills  then  /plugin install document-skills@anthropic-agent-skills
- Provided by: anthropic-skills
- Invocation: auto
- Area tags: documentation, writing
- Stack: docs
- Use when: a task creates, reads or edits Word documents (.docx, .dotx), such as reports, memos or letters with headings, tables of contents or tracked changes.
- Pairs with: anthropic-skills:pdf

## What it is

Anthropic's skill for Word documents.

## What it does

Creates, reads and edits .docx and .dotx files. Handles formatting (headings, page numbers, letterheads, tables of contents), images, find and replace, tracked changes and comments. Not for PDFs, spreadsheets or Google Docs.

## Install

In Claude Code run `/plugin marketplace add anthropics/skills`, then `/plugin install document-skills@anthropic-agent-skills`. The `document-skills` plugin bundles docx, pdf, pptx and xlsx. Claude apps (paid plans) ship these skills built in.

## Notes

- Verified from the repo README and `.claude-plugin/marketplace.json` (plugin `document-skills`, marketplace `anthropic-agent-skills`).
- Licence: the skill folder ships `LICENSE.txt` (Apache License 2.0).
