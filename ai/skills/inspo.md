# inspo

- Kind: skill
- Name: inspo
- Source: https://github.com/geomatta/geostudio
- Author: George Matta
- License: MIT
- Added: 2026-12-03
- Install: /plugin marketplace add geomatta/geostudio, then /plugin install inspo@geostudio
- Provided by: inspo plugin
- Invocation: auto
- Area tags: workflow, research, frontend, documentation
- Stack: react, nextjs, tailwind
- Use when: you send a web inspiration link to save, want a component rebuilt from the library, want to find or copy a saved component, or want patterns across the library.
- Pairs with: animate, emil-design-eng

## What it is

The user's own plugin skill. It manages a personal library of web inspiration links (`library/`) and copy-paste React components (`components/`).

## What it does

- `add <url>`: explore a link, tag it, write the entry, suggest a component if it fits.
- `build <entry>`: build every unique example as an instance and verify it against the source.
- `find <need>`: suggest matching entries and components for the current task.
- `use <component>`: copy a component into the current project and adapt it.
- `patterns` and `help`: summarise themes across the library; list commands.

## Install

In Claude Code: `/plugin marketplace add geomatta/geostudio`, then `/plugin install inspo@geostudio`. Without plugins: `npx skills add geomatta/geostudio` (from the repo README).

## Notes

- Finds the library through the `INSPO_LIBRARY` variable, `~/.claude/inspo/config.json`, or a read-only clone of `geomatta/inspo-library` in `~/.claude/inspo-cache`; `add` and `build` need a writable copy.
- Commits and pushes only on the user's word; asks before adding libraries or installing skills. Helper skills for `build` and `use` are listed in the plugin's `references/helper-skills.md`.
- MIT license from the repo README and LICENSE file.
