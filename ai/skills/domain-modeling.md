# domain-modeling

- Kind: skill
- Name: domain-modeling
- Source: https://github.com/mattpocock/skills
- Author: Matt Pocock
- License: MIT
- Added: 2026-12-03
- Install: npx skills add mattpocock/skills --skill domain-modeling
- Provided by: user
- Invocation: auto
- Area tags: documentation, planning
- Stack: any
- Use when: you discuss codebase terminology, edit a `GLOSSARY.md`, or record an ADR.
- Pairs with: grill-with-docs, grilling, to-spec

## What it is

A skill for building a project's domain model as you design. It treats vocabulary and decisions as things to write down the moment they settle.

## What it does

- Challenges terms that clash with `GLOSSARY.md` and proposes precise canonical terms for vague ones.
- Stress-tests relationships with invented edge-case scenarios and cross-checks claims against the code.
- Updates `GLOSSARY.md` inline (no implementation details in it); supports a multi-context repo via `GLOSSARY-MAP.md`.
- Offers an ADR only when the decision is hard to reverse, surprising without context and a real trade-off.

## Install

`npx skills add mattpocock/skills --skill domain-modeling` installs only this skill. Without `--skill` the installer asks which skills to take. The repo README also offers a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`); pick one route, not both.

## Notes

- Source path: `skills/engineering/domain-modeling` (also ships `GLOSSARY-FORMAT.md` and `ADR-FORMAT.md`). Not in the local lock file; the skill exists in the repo tree.
- Creates files lazily, only when there is something to write.
