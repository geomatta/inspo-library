# claude-docs

- Kind: mcp
- Name: claude-docs
- Source: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
- Author: Anthropic
- License: not stated
- Added: 2026-12-03
- Install: not found
- Provided by: user
- Invocation: auto
- Transport: http
- Area tags: documentation, writing, workflow
- Stack: docs
- Use when: you want Claude to create and edit a shareable document that stays a living doc, instead of a local file.
- Pairs with: claude-meetings

## What it is

The "Claude Docs" connector: a remote MCP server (claude.ai connector) for living docs that Claude creates and edits. Its server instructions describe docs "you create and edit here".

## What it does

- Creates a doc, or applies several operations to one doc in a single batch.
- Reads and queries a doc's tabs and text.
- Updates a tab's contents, renames a doc or tab, changes stored values.
- Exports and deletes docs.
- Serves usage guides (topics such as editing, tabs, comments, charts, diagrams, sharing).

## Install

not found: no public Anthropic page documents this connector by name. The general connector docs describe adding connectors in claude.ai (Customize page); whether this one is enabled there is not stated. Transport `http` is inferred from the remote connector model, not stated.

## Notes

- No public documentation found for this connector. Facts above come from the server's own tool list and instructions as seen in a session, not from official docs.
- Plan, cost and limits: not stated. The general connectors FAQ says connectors need a paid plan (Pro, Max, Team, Enterprise).
- Docs hold content you write into them; treat shared docs as visible to whoever you share with.
