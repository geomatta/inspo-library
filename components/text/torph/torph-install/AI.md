# Torph: install command, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`). Do not rebuild the morph. Source demo: "Install" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- `div` (inline-flex, baseline aligned, monospace): decorative prompt `span` (aria-hidden, muted, not selectable) and one `TextMorph`.
- `index.tsx` (`'use client'`): index state, one interval.
- Cycle: `index = (index + 1) % commands.length` every `interval` ms (default 1600). The first command shows at rest.

## Test data vs component
Component: layout, type, timer, props. Test data in `demo.tsx` only: the four commands.

## States
Rest on line 0. Cycling. Held (reduced motion, `autoplay` false, or fewer than two commands).

## Accessibility
Torph keeps the current text as real text in the DOM and hides its animated glyph layers from assistive tech (aria-hidden). The prompt is aria-hidden. No live region: a cycling line would be read out every 1.6 s. Reduced motion stops the cycle and holds line 0. `autoplay={false}` gives a pause for any page that needs one (WCAG 2.2.2).

## SEO and GEO
The commands are plain text in the DOM. Put the real install command first in `commands`: it is the one shown at rest and to crawlers.

## Animation
The morph is owned by Torph (duration and ease forwarded). Cycle timing is a plain interval. Reduced motion holds the first line.

## Tokens
Project: `color-foreground`, `color-muted`, `font-mono`, `font-weight-regular`.
Own variables: `--torph-install-size` (default 1.125rem).

## Optimization
One small client island, one interval, cleared on unmount. Only `torph` as extra dependency.

## Variations (document only)
- Other plugins (for example `mask`): pass `plugins` through to `TextMorph`.
- Copy button: add a button that copies the current line.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
