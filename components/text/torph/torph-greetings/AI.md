# Torph: greetings, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`). Do not rebuild the morph. Source example: "Greetings" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- `div` pill: inline flex, pill radius, sunken surface, padding 10 x 18 px, 16 px medium text.
- Inside: `<TextMorph>{items[index]}</TextMorph>` (renders a `span`).
- `index.tsx` (`'use client'`) uses the shared hooks `usePrefersReducedMotion` and `useCycle(length, interval)`.

## Test data vs component
Component: pill style, cycle timer, typed props (`items`, `interval`, `className`). Test data in `demo.tsx` only: the seven greetings and the neutral container.

## States
One state per word. The index advances every `interval` ms and wraps. Reduced motion: index stays 0, no timer.

## Accessibility
Torph keeps the real text in the DOM: an accessible copy for screen readers and an `aria-hidden` animated layer. Keep both. Under reduced motion the library also swaps text with no animation. The pill is not interactive, so no focus or tap target rule applies. The text changes on its own timer: if the words carry meaning, pause the cycle or use a live region (see Variations).

## SEO and GEO
The current word is plain text in the DOM. Only one word shows at a time, so crawlers see the first word. For quotable content list all words elsewhere on the page.

## Animation
Morph: library (default duration and ease). Direction: read per word by the library. Timer: `setInterval`, cleared on unmount and under reduced motion.

## Tokens
Project: `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `radius-panel`, `radius-pill`, `text-base`, `font-weight-medium`.
Own variables: `--greetings-size` (default 1rem, source 16 px), `--greetings-pad-x` (default 1.125rem), `--greetings-pad-y` (default 0.625rem).

## Optimization
One small client island. Only `torph` as extra dependency. One interval timer.

## Variations (document only)
- Pause on hover or focus: stop the timer while pointer or focus is inside.
- Announce changes: wrap in `aria-live="polite"` (the "Announced" example shows this).
- Other plugins: pass `plugins={[...]}` to `TextMorph`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
