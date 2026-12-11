# Torph: squeeze to abbreviate, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin) and `web-haptics@0.0.6`. Do not rebuild the morph. Source demo: "SqueezeToAbbreviate" on https://torph.lochie.me/examples.

## Anatomy
- Row (default 4rem high): cell plus handle.
- Cell: content-box, sunken surface, border, left radius, padding 0 14 px, overflow hidden. Its `width` is set every frame.
- Text span (`inline-flex`, 16 px, weight 500, nowrap) wraps one `TextMorph` showing `forms[form]`. It is the element measured.
- Handle: `span role="slider"`, 12 px wide, touch-none, 44 px hit area.
- Fixed-step spring loop (stiffness 0.22, damping 0.66, 60 Hz) parks at rest.
- Physics: natural width of each form measured once on mount. Start width = longest + 16. Width clamped to `shortest` .. `longest + 24`. Form = the longest whose natural width fits. No scaling: prose that distorts reads as broken.

## Test data vs component
Component: cell, handle, spring, keyboard, props. Test data in `demo.tsx` only: the five phrases, the label.

## States
Idle (every 3000 ms toggles between `longest + 24` and `shortest`), grabbed (width follows the pointer), released (spring settles at the release width), taken (idle off after first touch). Form changes fire a haptic tick.

## Accessibility
Handle is a `slider`: min 0, max forms - 1, now = forms - 1 - form, value text = the visible phrase. Arrow Left and Right move the width by 24 px. Visible focus ring, 44 px hit area. Torph keeps a visually hidden copy of the string, so the phrase is read once. Reduced motion: Torph swaps text without a morph and the idle loop is off. Dragging still moves the cell.

## SEO and GEO
Only the current form is in the DOM. For a quotable timestamp, pair it with a `time` element or the full phrase nearby.

## Animation
Morph: library. Cell width: per frame (layout, kept as in the source). Loop parks at rest.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-pill`, `font-weight-medium`.
Own variables: `--torph-squeeze-size` (default 1rem), `--torph-squeeze-height` (default 4rem).

## Optimization
One small client island. Extra dependencies: `torph`, `web-haptics`. One measuring pass on mount.

## Variations (document only)
- Other phrases (dates, units): pass different forms.
- Container-driven width: replace the pointer with a `ResizeObserver` on a parent.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
