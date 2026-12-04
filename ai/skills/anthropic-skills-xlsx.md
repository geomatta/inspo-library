# anthropic-skills:xlsx

- Kind: skill
- Name: anthropic-skills:xlsx
- Source: https://github.com/anthropics/skills/tree/main/skills/xlsx
- Author: Anthropic
- License: Apache-2.0
- Added: 2026-12-03
- Install: /plugin marketplace add anthropics/skills  then  /plugin install document-skills@anthropic-agent-skills
- Provided by: anthropic-skills
- Invocation: auto
- Area tags: data, documentation
- Stack: spreadsheets
- Use when: a spreadsheet file (.xlsx, .xlsm, .csv, .tsv) is the main input or output: create, fix, format, chart or clean tabular data.
- Pairs with: anthropic-skills:docx

## What it is

Anthropic's skill for spreadsheet files.

## What it does

Opens, edits and creates .xlsx, .xlsm, .xltx, .csv and .tsv files. Adds columns, formulas, formatting and charts, cleans messy tabular data, and converts between tabular formats. Not for Word, HTML reports or Google Sheets API work.

## Install

In Claude Code run `/plugin marketplace add anthropics/skills`, then `/plugin install document-skills@anthropic-agent-skills`. The `document-skills` plugin bundles docx, pdf, pptx and xlsx. Claude apps (paid plans) ship these skills built in.

## Notes

- Verified from the repo README and `.claude-plugin/marketplace.json` (plugin `document-skills`, marketplace `anthropic-agent-skills`).
- Licence: the skill folder ships `LICENSE.txt` (Apache License 2.0).
