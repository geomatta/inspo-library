# Time counter: AI spec

## What this is
A thin wrapper around `@kitlangton/rolling-number@0.4.1` (MIT, Kit Langton). Do not rebuild the rolling digits, reels or blur. Source example: the hero counter on <https://rolling.kitlangton.dev/>.

## Anatomy
- `index.tsx` (`'use client'`): `TimeCounter`. A `div role="timer" aria-live="off"` with an sr-only `label`, then `RollingNumber` with `format={{style:'unit',unit:'millisecond',unitDisplay:'short',maximumFractionDigits:0}}`.
- Clock: `setInterval` every `tickMs` (33) from `performance.now()`, skipped while `document.hidden`, refreshed on `visibilitychange`.
- `time-counter.css`: colours the unit slot (`[data-rn-key^="unit:"]` under `[data-time-counter]`) with `--time-counter-unit`.
- Type: `font-size: var(--time-counter-size)`, weight medium, line-height 1.25, tracking -0.065em, tabular lining digits.

## Test data vs component
Component (`index.tsx`): layout, style, behaviour, typed props. Test data (`demo.tsx` only): the label text and the neutral container.

## States
Running (default). Reduced motion: no roll, plain text. Hidden tab: clock paused, jumps to the true value on return.

## Accessibility
The library renders an sr-only semantic text value plus an `aria-hidden` animated layer. Keep both. Do not wrap the number in `aria-hidden`. `role="timer"` with `aria-live="off"`: it must not announce every 33 ms. Visible focus on interactive parts, 44 px tap targets. Reduced motion: `animated` is false, so the value shows as plain text.

## SEO and GEO
Real text in the DOM (the semantic value). Plain factual wording, for example "Time on this page: 1,234 ms". No canvas text, no layout shift: the library measures slots and keeps width stable.

## Animation
The library owns the roll (transform and opacity, spring easing from `duration`, interruptible, retargets from current speed). The component only passes `duration`, `motionBlur`, `animated`.

## Tokens
Project tokens: `color-foreground`, `color-muted`, plus demo only `color-border`, `color-surface-raised`, `radius-panel`.
Own CSS variables: `--time-counter-size` (default `clamp(3rem, 12.4vw, 9rem)`), `--time-counter-unit` (default `var(--color-muted)`).

## Optimization
Server-safe parts stay small: `'use client'` is needed only for state and effects. No dependency beyond the library. time-counter0

## Variations (document only)
time-counter1

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
