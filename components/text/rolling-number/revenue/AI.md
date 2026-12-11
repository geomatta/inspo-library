# Revenue card: AI spec

## What this is
A thin wrapper around `@kitlangton/rolling-number@0.4.1` (MIT, Kit Langton). Do not rebuild the rolling digits, reels or blur. Source example: the Revenue card on <https://rolling.kitlangton.dev/>.

## Anatomy
- `index.tsx` (`'use client'`): `Revenue`. An `article` with an `h2` and a number box. `RollingNumber` gets `format={{style:'currency',currency,maximumFractionDigits:0}}`.
- Flash: an effect compares `value` with the previous one. On an increase, with `animated`, `flash` and no reduced motion, it runs `element.animate([{color:'var(--revenue-flash)'},{color:'var(--revenue-ink)'}],{duration:1800,easing:'ease-out'})`. A new change cancels the running one.

## Test data vs component
Component (`index.tsx`): layout, style, behaviour, typed props. Test data (`demo.tsx` only): the label "Revenue", the amount 8240, the $125 step and the "Add a $125 sale" button.

## States
Idle. Rolling and flashing (value up, animated). Rolling without flash (value down). Silent update (`animated={false}`, used for keyboard activation). Reduced motion: no roll, no flash.

## Accessibility
The library renders an sr-only semantic text value plus an `aria-hidden` animated layer. Keep both. Do not wrap the number in `aria-hidden`. The flash is colour only and never carries meaning alone. Contrast of both colours against the card is at least 4.5:1 in all themes (foreground and accent tokens). Visible focus on interactive parts, 44 px tap targets. Reduced motion: `animated` is false, so the value shows as plain text.

## SEO and GEO
Real text in the DOM (the semantic value). Plain factual wording, for example "Time on this page: 1,234 ms". No canvas text, no layout shift: the library measures slots and keeps width stable.

## Animation
The library owns the roll (transform and opacity, spring easing from `duration`, interruptible, retargets from current speed). The component only passes `duration`, `motionBlur`, `animated`.

## Tokens
Project tokens: `color-foreground`, `color-muted`, `color-border`, `color-accent`, `color-surface-raised`, `radius-panel`, `text-xs`, `font-weight-medium`; demo button also `color-surface-sunken`, `radius-control`.
Own CSS variables: `--revenue-ink` (resting colour, default `var(--color-foreground)`), `--revenue-flash` (default `var(--color-accent)`), `--revenue-width` (default 20rem).

## Optimization
Server-safe parts stay small: `'use client'` is needed only for state and effects. No dependency beyond the library. revenue0

## Variations (document only)
revenue1

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
