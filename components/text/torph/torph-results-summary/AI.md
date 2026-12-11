# Torph: results summary, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`). Do not rebuild the morph. Source example: "ResultsSummary" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- Root `div` with type classes, holding one `TextMorph`.
- `index.tsx` (`'use client'`) holds the index state, the interval and a small `usePrefersReducedMotion` hook (`useSyncExternalStore`, server value false).
- `ease` is the spring `{ stiffness: 150, damping: 19, mass: 1.2 }`. Keep it as a module constant so the object is stable.

## Test data vs component
Component: cycle, spring, type, typed props (`items`, `format`, `interval`). Test data in `demo.tsx` only: the four `{ shown, total }` states and the sentence.

## States
Four states in order: 24 of 1,208; 24 of 986; 12 of 986; 12 of 47. Loops. Reduced motion holds state 0.

## Accessibility
Torph keeps the real text readable for assistive tech and hides its animated layer (aria-hidden). The text is real DOM text. The cycle is decorative, so there is no live region; if the sentence reports real results, wrap it in `aria-live="polite"` in the host page. Reduced motion: the cycle stops and the library also respects the media query.

## SEO and GEO
The sentence is plain factual text. Heading level is the host page's choice.

## Animation
The library owns the morph (transform and opacity). Spring ease, interruptible: a new state picks up from where the last got to.

## Tokens
Project: `color-foreground`, `font-weight-semibold`.
Own variable: `--torph-results-summary-size` (default 1.125rem, measured 18 px).

## Optimization
One small client island. Only dependency beyond React: `torph`.

## Variations (document only)
- Drive the state from search results instead of the timer: pass a single item and change it.
- Another plugin: pass `plugins={[odometer()]}` for rolling digits.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
