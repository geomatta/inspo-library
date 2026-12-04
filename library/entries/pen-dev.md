# pen.dev

- URL: https://www.pen.dev/
- Added: 2026-12-04
- Kind: site, tool
- Field: design, ai
- Purpose: usable, inspiration
- Topic: ai-workflows, interaction, performance, motion
- Tech tags: agentic-canvas, MCP, WebMCP, CLI, WebGL, shaders, Tailwind, JSON-format, iframe-demos

## What it is

Marketing site of pen.dev, a design canvas where AI agents (Claude, ChatGPT and other models) build and edit designs next to manual tools. It imports any website as editable layers, exports frames as HTML with Tailwind, and stores designs in an open JSON format (`.pen`) that agents read natively. Agents connect through MCP, WebMCP or a CLI. Product is by High Agency Inc.; the site states no licence for its content.

## Why it is good

- The hero is the product: a prompt box (design description or website URL) sits above a live, interactive editor mock that shows agents building a landing page, a mobile screen and a showcase board in parallel.
- Each feature card carries its own small looping demo inside an iframe, so the feature list shows the feature and does not only describe it.
- Plain, short copy. Each feature gets one heading and one sentence ("Pen tool", "Masking", "Snapping").
- A clear claim with numbers: 10000 photos, 10GB of content, 60fps.
- Dark theme with a dark-mode switch, skip link, and a cookie dialog that has equal Decline and Accept buttons.

## Technique

- Hero editor mock is an iframe page (`stories/website.html`) with a scripted story: agent prompts, layers, properties panel, model names per board.
- A chrome nib in a separate iframe reacts to pointer input (`interactive=1`).
- Feature demos load lazily as separate iframes; they are blank until scrolled into view.
- A "Goodies playground" region is draggable and works with arrow keys.
- Feature grid is a 3-column set of cards with a heading, a demo area and one line of text.
- Open format and MCP docs sit one link away (`docs.pen.dev`), which lets agents use the product.

## When to use it

- Landing page for a developer or AI tool that needs to show the product in the first screen.
- Feature grids where each item has a looping demo.
- Positioning an AI product through an open file format and agent protocols (MCP, CLI).

## Related

- aiforui-dev-skills
- codepen-webmcp

## Linked component

none
