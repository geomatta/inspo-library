# Overriding heading levels with the headingoffset HTML attribute

- URL: https://blog.master.dev/overriding-heading-levels-with-the-headingoffset-html-attribute/
- Added: 2026-12-03
- Kind: article
- Field: tech, content
- Purpose: knowledge, usable
- Topic: a11y, layout
- Tech tags: HTML, headingoffset, headingreset, aria-level, CSS-:heading()
- License: not stated (copyright notice: Master.dev, 2026)

## What it is

An article by Daniel Schwarz (Master.dev, published 2026-11-02). `headingoffset` adds an integer (0 to 8) to a heading's level; offsets add up across nested containers and the heading itself, capped at level 9. `headingreset` cancels inherited offsets (useful for `<aside>`, `<dialog>`). `:heading(n)` selects headings by computed level. `aria-level` overrides the level directly and can make `role="heading"` elements. Example: `headingoffset="2"` around `headingoffset="3"` around `<h1>` gives level 6.

Support: only Firefox Nightly 153 behind `dom.headingoffset.enabled`. The author says it is not usable until all major browsers ship it.

## Why it is good

- Solves reusable components that sit at different depths and need correct heading levels.
- Clear rules for how offsets, reset and aria-level combine.

## Technique

- Offsets accumulate; aria-level is absolute.
- Verify computed levels in Firefox DevTools Accessibility panel.
- Use sparingly and comment nested offsets.

## When to use it

- Reference for the SEO and accessibility rule of correct heading levels in components. Do not rely on it yet: no cross-browser support.

## Related

- None yet.

## Linked component

- None. Not a visual piece.
