# Torph: rewrite, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) with the `mask` plugin from `torph/plugins/mask`. Do not rebuild the morph. Source example: "ExampleRewrite" on https://torph.lochie.me/examples.

## Anatomy
- Root `div`: flex column, items end, justify end, gap 8 px, height 6.75rem (108 px).
- Bubble `div[data-part="bubble"]`: max width 16rem, panel radius, padding 10 x 14 px, 13 px medium text. The tail is a rotated square in `torph-rewrite.css`.
- Tone row: sparkle SVG (11 px, aria-hidden) plus `<TextMorph plugins={MASK}>`, 12 px medium, muted.
- `index.tsx` (`'use client'`) holds index state, interval and a `usePrefersReducedMotion` hook. `MASK = [mask()]` is a module constant.

## Test data vs component
Component: bubble, tone row, cycle, plugin, typed props (`messages`, `interval`). Test data in `demo.tsx` only: Direct, Friendly, Professional and their texts.

## States
Three rewrites in order, loop. Reduced motion holds rewrite 0.

## Accessibility
Torph keeps real text readable for assistive tech and hides its animated layer (aria-hidden). Sparkle is decorative (aria-hidden). The cycle is decorative, so there is no live region. Tone is shown as text, not colour. Reduced motion: cycle stops; the library also respects the media query.

## SEO and GEO
Message and tone are plain text in the DOM.

## Animation
The library owns the morph. The mask plugin keeps the label's box still and moves text inside it (transform and opacity). Interruptible.

## Tokens
Project: `color-surface-sunken`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `font-weight-medium`.
Own variables: `--torph-rewrite-bubble` (default `var(--color-surface-sunken)`), `--torph-rewrite-icon` (default `var(--color-accent)`).

## Optimization
One small client island. One small CSS file for the tail. Only dependency beyond React: `torph`.

## Variations (document only)
- Drive the tone from a button instead of a timer.
- Other mask options: `mask({ from: 'left' })`, `bounce`, `cascade`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
