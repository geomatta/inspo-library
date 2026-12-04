# anthropic-skills:pdf

- Kind: skill
- Name: anthropic-skills:pdf
- Source: https://github.com/anthropics/skills/tree/main/skills/pdf
- Author: Anthropic
- License: Apache-2.0
- Added: 2026-12-03
- Install: /plugin marketplace add anthropics/skills  then  /plugin install document-skills@anthropic-agent-skills
- Provided by: anthropic-skills
- Invocation: auto
- Area tags: documentation
- Stack: pdf
- Use when: a task touches a .pdf file: extract text or tables, merge, split, rotate, watermark, fill forms, encrypt, OCR, or create a new PDF.
- Pairs with: anthropic-skills:docx

## What it is

Anthropic's skill for PDF processing.

## What it does

Reads and extracts text, tables and images, merges and splits PDFs, rotates pages, adds watermarks, fills forms, encrypts and decrypts, runs OCR on scans, and creates new PDFs. Uses Python libraries and command-line tools; FORMS.md and REFERENCE.md hold the details.

## Install

In Claude Code run `/plugin marketplace add anthropics/skills`, then `/plugin install document-skills@anthropic-agent-skills`. The `document-skills` plugin bundles docx, pdf, pptx and xlsx. Claude apps (paid plans) ship these skills built in.

## Notes

- Verified from the repo README and `.claude-plugin/marketplace.json` (plugin `document-skills`, marketplace `anthropic-agent-skills`).
- Licence: the skill folder ships `LICENSE.txt` (Apache License 2.0).
