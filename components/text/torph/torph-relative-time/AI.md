# Torph: relative time, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`). Do not rebuild the morph. Source example: "RelativeTime" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- `span` line: 18 px, weight 600, line height 1.35, foreground colour.
- Static `label` text, a space, then `<TextMorph>{items[index]}</TextMorph>` (renders a `span`).
- `index.tsx` (`'use client'`) uses the shared hooks `usePrefersReducedMotion` and `useCycle(length, interval)`.

## Test data vs component
Component: line style, cycle timer, typed props (`label`, `items`, `interval`, `className`). Test data in `demo.tsx` only: "Edited", the six times, the neutral container.

## States
One state per value. The index advances every `interval` ms and wraps. Reduced motion: index stays 0, no timer.

## Accessibility
Torph keeps the real text in the DOM: an accessible copy for screen readers and an `aria-hidden` animated layer. The label and the time read as one sentence. Not interactive, so no focus or tap target rule applies. If the value updates while a user reads, announce it with `aria-live="polite"` on the wrapper, or use a `<time>` element outside the morph (see Variations).

## SEO and GEO
The current value is plain text in the DOM next to its label. For a machine readable date, render a `<time dateTime>` next to it with the real timestamp.

## Animation
Morph: library (default duration and ease). Shared letters stay, the library moves only the changed parts. Timer: `setInterval`, cleared on unmount and under reduced motion.

## Tokens
Project: `color-surface-raised`, `color-border`, `color-foreground`, `radius-panel`, `font-weight-semibold`.
Own variable: `--relative-time-size` (default 1.125rem, source 18 px).

## Optimization
One small client island. Only `torph` as extra dependency. One interval timer.

## Variations (document only)
- Real clock: replace the cycle with `formatDistanceToNow` on a one minute timer.
- Machine readable date: wrap the line in `<time dateTime={iso}>`.
- Live announcements: add `aria-live="polite"`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
