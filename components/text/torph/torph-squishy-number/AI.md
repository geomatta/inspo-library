# Torph: squishy number, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin) and `web-haptics@0.0.6`. Do not rebuild the morph. Source demo: "SquishyNumber" on https://torph.lochie.me/examples.

## Anatomy
- Row, 4rem high: box plus handle.
- Box: content-box, sunken surface, border, left radius, padding 0 14 px, overflow hidden. Its `width` is set every frame.
- Text span (`inline-flex`, `origin-left`, 32 px, bold 700, tabular, nowrap) wraps one `TextMorph` that shows `forms[form]`. This span is the element measured and scaled.
- Handle: `span role="slider"`, 12 px wide, touch-none, 44 px hit area.
- Fixed-step spring loop (stiffness 0.2, damping 0.62, 60 Hz) parks at rest.
- Physics: widths of all forms are measured once on mount (`measureForms`). Width is clamped to `lastForm * floor` .. `firstForm * ceiling`. The form is the longest one with `natural * floor <= width`. Scale: `k = clamp(width / natural, floor, ceiling)`, `transform: scaleX(k) scaleY(1 + (1 - k) * 0.35)`.
- At rest the spring pulls to the natural width of the current form, so a squashed figure never stays squashed.

## Test data vs component
Component: box, handle, spring, squash, keyboard, props. Test data in `demo.tsx` only: the four forms, the label.

## States
Idle (every 3400 ms toggles between widest and narrowest), grabbed (width follows the pointer), released (spring to the natural width), taken (idle off after first touch). Form changes fire a haptic tick.

## Accessibility
Handle is a `slider`: min 0, max forms - 1, now = forms - 1 - form, value text = the visible form. Arrow Left and Right move the width by 24 px. Visible focus ring, 44 px hit area. Torph keeps a visually hidden copy of the string, so the figure is read once. Reduced motion: Torph swaps text without a morph, the squash transform is not applied, the idle loop is off. Dragging still moves the box.

## SEO and GEO
Only the current form is in the DOM. If the figure must be quotable, state it in full (1,248,392) in nearby text.

## Animation
Morph: library. Box width: per frame (layout, kept as in the source). Squash: `transform` only. Loop parks at rest.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-pill`.
Own variable: `--torph-squishy-number-size` (default 2rem, measured from the source).

## Optimization
One small client island. Extra dependencies: `torph`, `web-haptics`. One measuring pass on mount.

## Variations (document only)
- Other figures (currency, bytes): pass different forms.
- Width from a parent container: replace the pointer with a `ResizeObserver`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
