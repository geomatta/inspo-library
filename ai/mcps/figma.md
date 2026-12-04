# figma

- Kind: mcp
- Name: figma
- Source: https://developers.figma.com/docs/figma-mcp-server/
- Author: Figma
- License: not stated
- Added: 2026-12-03
- Install: claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
- Provided by: user
- Invocation: auto
- Transport: http
- Area tags: design, design-systems, frontend
- Stack: figma, react
- Use when: you turn a Figma design into code, need its variables and components as context, or want to write into a Figma file.
- Pairs with: none

## What it is

Figma's official MCP server. The remote server at `https://mcp.figma.com/mcp` is the recommended variant; a desktop server runs locally through the Figma desktop app.

## What it does

- Generates code from selected frames.
- Extracts design context: variables, components, layout.
- Retrieves FigJam and Make resources.
- Reads comment threads (`get_comments`).
- Keeps output consistent with Code Connect.
- Writes to the canvas in Design, FigJam and Slides (remote server only).

## Install

Run the command above, start a new Claude Code session, type `/mcp`, select figma, choose Authenticate and click "Allow access" in the browser. Docs also offer a plugin route: `claude plugin install figma@claude-plugins-official` (docs recommend installing Figma's skills for canvas writing).

## Notes

- Remote vs desktop: remote needs no desktop app and has the broadest features (write-to-canvas, code to canvas, comments, Specs writing). Desktop needs a Dev or Full seat on a paid plan and does not list write-to-canvas; Figma for Government supports only desktop.
- Writing outside your drafts requires a Full seat. Rate limits are on Figma's "Plans, access, and permissions" page, not stated in the pages read.
- Figma Specs support is in open beta.
