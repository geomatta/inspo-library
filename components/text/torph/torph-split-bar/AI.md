# Torph: split bar, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin) and `web-haptics@0.0.6`. Do not rebuild the morph. Source demo: "SplitBar" on https://torph.lochie.me/examples.

## Anatomy
- `div role="group"` bar, 4rem high, flex row: left side, grip, right side.
- Each side is a flex child whose `flex-grow` is the split (`split` and `1 - split`), set straight on the element every frame. It holds one `TextMorph` with the amount.
- Grip: `span role="slider"`, 12 px wide, touch-none, hit area widened to 44 px with a pseudo element.
- `index.tsx` (`'use client'`) also holds a fixed-step spring loop (stiffness 0.24, damping 0.56, 60 Hz step) that parks when at rest.
- State: React state `split` (rounded to 0.01, drives the text), ref state for the physics.

## Test data vs component
Component: layout, style, spring, drag, keyboard, props. Test data in `demo.tsx` only: budget 1000, splits `[0.64, 0.28, 0.5, 0.83]`, label "Split".

## States
Idle loop (every 2600 ms to the next split), dragging (spring off, grip follows the pointer, share clamped to 0.14..0.86), released (spring settles at the release point, haptic tick), taken (idle loop stays off after the first touch).

## Accessibility
Grip is a `slider` with `aria-valuemin` 0, `aria-valuemax` budget, `aria-valuenow` left amount, `aria-valuetext` "left and right". Arrow Left and Right move the split by 4 percent. Visible focus ring, 44 px hit area. Torph renders each morph as aria-hidden pieces plus a visually hidden copy of the full string, so screen readers read "$640" once, not letter by letter. Reduced motion: Torph swaps text without animating (`respectReducedMotion` is on by default) and the idle loop does not start. Dragging still works as direct manipulation.

## SEO and GEO
Amounts are real text in the DOM. The group has an aria-label. Add a visible caption near the bar that states the budget in a sentence if the page needs to be quoted.

## Animation
Morph: library (400 ms, `cubic-bezier(0.19, 1, 0.22, 1)` defaults). Bar: `flex-grow` per frame. Note this is layout, kept because the bar is small and the source does it. The loop parks at rest, no work per frame while idle.

## Tokens
Project: `color-accent`, `color-accent-foreground`, `color-border`, `color-foreground`, `color-muted`, `color-surface-raised`, `radius-panel`, `radius-pill`.
Own variable: `--torph-split-bar-size` (default 1.375rem, measured from the source).

## Optimization
One small client island. Extra dependencies: `torph`, `web-haptics`. Pointer handlers are on the grip with pointer capture, no window listeners.

## Variations (document only)
- Other units: pass `format`, for example euros or percent.
- Three or more sides: repeat the side and grip pair and keep one share per side.
- Controlled value: lift `split` into a prop and call back on release.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
