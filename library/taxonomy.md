# Taxonomy

Every entry answers four questions. Each answer is one or more values from the tables below. The gallery filters and the Slack intake read this file, so keep the tables in this exact shape.

Tech tags are free-form (for example `GSAP`, `WebGL`, `CSS-only`) and need no review.

## Kind

What the link is.

| Value | Meaning |
|---|---|
| `site` | A website, portfolio or product page you visit. |
| `article` | A written post, doc page or write-up. |
| `demo` | A live example or experiment you can try. |
| `component` | A single UI piece with code you can look at or copy. |
| `library` | Installable code (package, web component, runtime) with usage steps. |
| `skill` | An AI agent skill, or a set of them. |
| `tool` | An app or service you run to get work done. |
| `course` | A structured lesson or series to learn from. |

## Field

What area it affects.

| Value | Meaning |
|---|---|
| `design` | Visual design, UX, art direction, typography. |
| `tech` | Code, tooling, performance, accessibility in code. |
| `ai` | AI agents, skills, MCP, prompts and AI workflows. |
| `content` | Writing, SEO, structure of information. |

## Purpose

What a person can do with the link. This is the first filter in the gallery.

| Value | Shown as | Meaning |
|---|---|---|
| `inspiration` | Look | Nothing to take. Good to see. |
| `knowledge` | Learn | Read or watch to understand something. |
| `usable` | Use | Install it or copy it and use it today. |
| `buildable` | Rebuild | We can rebuild it here as a component. |

## Topic

The subject. Reuse a topic before adding one.

| Value | Meaning |
|---|---|
| `motion` | Animation, transitions, timing. |
| `layout` | Grids, spacing, structure of a page or piece. |
| `typography` | Type, text treatment. |
| `navigation` | Menus, steppers, moving between views. |
| `scroll` | Scroll-driven behaviour. |
| `3D` | 3D, WebGL, depth effects. |
| `interaction` | Input, gestures, controls, feedback. |
| `a11y` | Accessibility. |
| `performance` | Speed, frame rate, weight. |
| `mobile` | Touch, small screens. |
| `design-systems` | Tokens, component libraries, system rules. |
| `ai-workflows` | Working with agents, skills, MCP. |
| `art-direction` | A strong visual style or concept. |
| `interactive-learning` | Teaching through interaction. |
| `footer` | Page footers: structure, links, content blocks. |

## Rules

- Pick values in every dimension. Several values per dimension are fine.
- Link unclear: open it in the browser first, then pick. Still unclear: ask (see `add.md` in the `inspo` skill, step "Tag").
- Free entry: a person may type a value that is not in a table. Save it on a `- Proposed:` line (for example `- Proposed: kind: podcast`), not in the field. The library owner then decides: it fits an existing value (rename it), it needs a new value (add a row with a definition here), or it is noise (drop it).
