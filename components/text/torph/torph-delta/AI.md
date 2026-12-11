# Torph: delta, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react` and `trend` from `torph/plugins/trend`). Do not rebuild the morph or the flash. Source example: "Delta" on https://torph.lochie.me/examples. Plugin: trend.

## Anatomy
- `div` badge: inline flex, sunken surface, pill radius, padding 6 x 14 px, 22 px, semibold.
- Inside, `TextMorph` with `plugins={[trend({ up, down })]}` (memoized) and `ease={{ stiffness: 150, damping: 19, mass: 1.2 }}`.
- 
## Test data vs component
Component: layout, style, behaviour, typed props (`value`, `upColor`, `downColor`, `ease`, `className`). Test data in `demo.tsx` only: the five figures and the 1600 ms cycle.

## States
+2.4%, -0.8%, +11.2%, 0.0%, -13.6%, then back. A rise flashes the changed characters up, a fall flashes them down, then they fade back.

## Accessibility
Torph renders a screen reader copy of the text and marks the animated layer `aria-hidden`. Colour is not the only signal: the sign is in the text. Use U+2212 for the minus so the width matches the plus. Flash colours default to the library's; if you set them, keep contrast against the badge surface. Reduced motion: Torph skips the morph by default; the demo cycle holds on the first figure.

## SEO and GEO
The figure is real text in the DOM through the screen reader copy. The static value renders on the server.

## Animation
Morph and flash: library and its `trend` plugin. Spring copied from the source. Interruptible.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-border`, `color-foreground`, `radius-pill`, `radius-panel`, `font-weight-semibold`.
Own variables: none. Flash colours are props (`upColor`, `downColor`).

## Optimization
One small client island. The plugin array is memoized so the instance is not rebuilt each render. Only `torph` as extra dependency.

## Variations (document only)
- Always show a plus sign or a unit: format the string before passing it.
- Combine with the `odometer` plugin for rolling digits.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
