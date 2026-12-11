# Torph: dimensions, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin). Do not rebuild the morph. Source demo: "Dimensions" on https://torph.lochie.me/examples.

## Anatomy
- Card `div`: raised surface, border, panel radius, padding 20 px.
- A wrapper `div` with the type (24 px, semibold, `tabular-nums`) around one `TextMorph` with `ease={{ stiffness: 150, damping: 19, mass: 1.2 }}`.
- Pause button below, 44 px tap target, `aria-pressed`.
- `useCycle(length, interval, paused)` steps an index.

## Test data vs component
Component: layout, style, spring, timer, pause button, typed props. Test data in `demo.tsx` only: the four sizes and the button names.

## States
Cycling, paused, reduced motion (holds value 0, no timer).

## Accessibility
Torph keeps the real text in the DOM for assistive tech and animates a separate visual layer. Keep both. The pause button is a real `button` with `aria-pressed` and a visible focus ring (WCAG 2.2.2). Reduced motion: the timer stops and Torph's `respectReducedMotion` default applies.

## SEO and GEO
The current size is plain text in the DOM (with the multiplication sign U+00D7). Cycling content is decoration.

## Animation
Spring from the source: stiffness 150, damping 19, mass 1.2. With a spring, `duration` is ignored. The wrapper adds no other motion.

## Tokens
Project: `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-control`, `text-xs`, `text-base`, `font-sans`, `font-weight-semibold`.
Own variable: `--torph-dimensions-size` (default 1.5rem, 24 px from the source).

## Optimization
One small client island. Extra dependency: `torph` only. The spring object is a module constant, so it is not recreated per render.

## Variations (document only)
- Odometer plugin for digit-by-digit motion: pass `plugins={[odometer()]}` from `torph/plugins/odometer`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
