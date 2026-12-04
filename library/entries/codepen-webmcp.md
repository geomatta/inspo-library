# WebMCP in CodePen

- URL: https://blog.codepen.io/docs/pens/codepen-ai/webmcp/
- Added: 2026-12-03
- Kind: article
- Field: ai, tech
- Purpose: knowledge
- Topic: ai-workflows, interaction
- Tech tags: WebMCP, document.modelContext, navigator.modelContextTesting, agent-browser, Chrome-extension
- License: not stated

## What it is

CodePen docs page on WebMCP support in its editor. WebMCP is described as an emerging web standard that lets a site expose functionality as tools (natural-language description plus structured schema) so AI agents call them instead of reading the DOM or taking screenshots. The page lists three ways to use it: the ChatGPT desktop app's in-app browser (detects tools automatically), Vercel Labs' `agent-browser` CLI with local agents (Claude Code, Codex, Open Code, Pi), and Google's WebMCP Chrome extension (built from source, loaded unpacked). Testing needs a Chrome flag that exposes `document.modelContext` and `navigator.modelContextTesting`. The page names no specific WebMCP tools or MCPs.

## Why it is good

- Short, practical map of how agents reach a web app's tools today.
- Shows the API surface to look for when making a site agent-ready.

## Technique

- Site registers tools with descriptions and schemas; the agent calls them directly.

## When to use it

- Reference when making this gallery or its components operable by agents.

## Related

- [aiforui-dev-skills](aiforui-dev-skills.md): agent skills for UI work.

## Linked component

- None. Not a visual piece.
