# MicroLighter: a zero-dep syntax highlighter

- URL: https://davatron5000.github.io/microlighter/
- Added: 2026-12-08
- Kind: library, site
- Field: tech
- Purpose: usable
- Topic: performance
- Tech tags: vanilla-JS, CSS-Highlight-API, TextMate-grammars, custom-element, npm, zero-dependencies
- License: not stated on the page (links to its GitHub repo)

## What it is

A syntax highlighter for `language-*` code blocks. It uses TextMate grammars (the VS Code format) that lazy-load per language, and it paints with the CSS `::highlight()` API. An optional `<micro-lighter>` custom element adds a copy button and line numbers.

## Why it is good

- No span-per-token markup: the DOM stays plain text.
- Reports about 2.09 kB gzipped.
- Reuses VS Code grammars, so language support is broad.

## Technique

- Install with `npm install microlighter`.
- Mark code blocks with `language-*` classes; grammars load only for the languages used.
- Colours come from CSS themes through the `::highlight()` pseudo-element.

## When to use it

- Code blocks in docs or blogs where weight and clean markup matter.

## Related

none

## Linked component

none
