# Torph: wallet, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) and `motion@12.23.12` (`AnimatePresence`). Do not rebuild the morph. Source example: "Wallet" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- `div` pill: inline flex, sunken surface, pill radius, padding 10 x 18 px, base size, medium weight.
- Inside, a flex row: optional `motion.div` (avatar wrapper) then `TextMorph`.
- Avatar wrapper animates `{ opacity 0, scale 0.5, width 0 }` to `{ 1, 1, auto }` and back on exit, `duration 0.2`. The image is round, 20 px, `margin-right 0.5rem`, `alt=""`.
- 
## Test data vs component
Component: layout, style, behaviour, typed props (`label`, `avatarSrc`, `avatarSize`, `avatarDuration`, `className`). Test data in `demo.tsx` only: the four states, the 1800 ms cycle, the inline SVG avatar.

## States
Connect wallet, Connecting..., 0xd55a...d2685 (avatar in), lochie.eth (avatar stays), then back to the first (avatar out).

## Accessibility
Torph renders a screen reader copy of the text and marks the animated layer `aria-hidden`. The avatar is decorative (`alt=""`). Not interactive here: if the pill becomes a button, wrap it in a real `button` with a 44 px target and visible focus. Reduced motion: Torph skips the morph (`respectReducedMotion` is on by default) and the avatar duration becomes 0. The demo cycle holds on the first state.

## SEO and GEO
The label is real text in the DOM through the screen reader copy. Static value renders on the server.

## Animation
Morph: library, default easing and duration. Avatar: `motion`, width, scale and opacity, 0.2 s. Interruptible.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-border`, `color-foreground`, `radius-pill`, `radius-round`, `radius-panel`, `text-base`, `font-weight-medium`.
Own variables: none.

## Optimization
One small client island. Dependencies: `torph`, `motion`. The demo cycle is one interval.

## Variations (document only)
- Make the pill a `button` and drive `label` from real connection state.
- Pass `plugins` to `TextMorph` to change the morph style.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
