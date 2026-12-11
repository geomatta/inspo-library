# Torph: versions, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) with the `mask` plugin (`torph/plugins/mask`). Do not rebuild the morph or the mask. Source example: "Versions" on https://torph.lochie.me/examples.

## Anatomy
- A single `TextMorph` (renders a `span`) with `plugins={MASK}` where `MASK = [mask()]` at module level.
- Classes: mono font, 24 px, regular weight, line height 1.35, foreground colour.
- `index.tsx` (`'use client'`) uses the shared hooks `usePrefersReducedMotion` and `useCycle(length, interval)`.

## Test data vs component
Component: type style, plugin, cycle timer, typed props (`items`, `interval`, `className`). Test data in `demo.tsx` only: the four versions and the neutral container.

## States
One state per value. The index advances every `interval` ms and wraps. Reduced motion: index stays 0, no timer.

## Accessibility
Torph keeps the real text in the DOM: an accessible copy for screen readers and an `aria-hidden` animated layer. The mask plugin clips only the animated layer. Not interactive, so no focus or tap target rule applies. Under reduced motion the library swaps text with no animation.

## SEO and GEO
The current version is plain text in the DOM. For quotable content, state the latest version in normal text elsewhere.

## Animation
Morph and mask: library (plugin defaults). Timer: `setInterval`, cleared on unmount and under reduced motion. Keep the plugins array stable (module constant): a new array each render rebuilds the morph.

## Tokens
Project: `color-surface-raised`, `color-border`, `color-foreground`, `radius-panel`, `font-mono`, `font-weight-regular`.
Own variable: `--versions-size` (default 1.5rem, source 24 px).

## Optimization
One small client island. Only `torph` as extra dependency. One interval timer.

## Variations (document only)
- Mask options: `mask({ from: 'above', stagger, letters })` changes the slide edge and timing.
- Other strings (dates, hashes): pass any text, the plugin is not specific to versions.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
