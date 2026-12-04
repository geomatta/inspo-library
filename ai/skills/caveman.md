# caveman

- Kind: skill
- Name: caveman
- Source: https://github.com/JuliusBrussee/caveman
- Author: JuliusBrussee
- License: not stated (verify on the repo)
- Added: 2026-12-03
- Install: npx skills add JuliusBrussee/caveman
- Provided by: user
- Invocation: auto
- Area tags: workflow, writing
- Stack: any
- Use when: you want short answers and fewer output tokens in any project, in chat, with code and commits kept in normal prose.
- Pairs with: writing-for-agents

## What it is

A communication-mode skill. It tells the agent to reply tersely: drop articles, filler and pleasantries, keep technical terms and code exact.

## What it does

Offers intensity levels (lite, full, ultra, and classical-Chinese variants), stays active for the whole session until switched off, and drops back to normal prose for security warnings, irreversible actions and anything written to files (code, commits, docs). Compresses style, not language or technical content.

## Install

`npx skills add JuliusBrussee/caveman` installs it into `~/.agents/skills` and links it for the agents found on the machine. Start a session and run `/caveman`, or say "caveman mode".

## Notes

- Verified from the local skill lock file (`source: JuliusBrussee/caveman`, GitHub).
- Persisted text (commits, docs, PR text) stays normal prose by design.
