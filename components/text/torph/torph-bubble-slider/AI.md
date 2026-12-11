# Torph: bubble slider, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) and `web-haptics@0.0.6`. Do not rebuild the morph. Source demo: "BubbleSlider" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- Root `div[data-torph="bubble-slider"]`, then `[data-part]` children: `track`, `fill` (scaleX), `input` (native range, opacity 0, 44 px tall, thumb 18 px), `anchor` (zero-size, translateX to the thumb), `thumb`, `bubble` (swings about the tail tip), `value` (wraps `TextMorph`).
- `index.tsx` (`'use client'`): a fixed-step motion loop (parks when settled), the pendulum, autoplay interval, ResizeObserver.
- Physics: bob on a spring, `STIFFNESS 0.16`, `DAMPING 0.67`, `MAX_TILT 28` deg with `tanh` softening at 30 px, stretch `min(|vel| * 0.006, 0.13)`, preset glide `0.09` per frame. Thumb x = `9 + value / max * (width - 18)`.
- Autoplay every `autoplayMs` to the next preset; the first user input stops it for good.

## Test data vs component
Component: layout, style, physics, props. Test data in `demo.tsx` only: presets `[72, 18, 94, 41, 63]` and the label.

## States
Autoplay, dragging, settled, user-taken (no autoplay), reduced motion (still).

## Accessibility
Real `input type="range"` with `aria-label` and `aria-valuetext` (formatted). Keyboard arrows, Home, End, page keys come from the browser. Visible focus ring on the thumb through `:focus-visible` on the input. Input row is 44 px tall. Torph keeps the text as real text in the DOM and hides its animated layers from assistive tech. Reduced motion: no autoplay, no swing, value jumps. Forced colours: borders and a solid thumb.

## SEO and GEO
The value is plain text in the DOM. Use a descriptive `label`.

## Animation
Morph: Torph. Bubble: `transform` only, written per frame from the loop (no React render per frame; React state updates only when the rounded value changes). Loop parks when settled.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-accent`, `color-accent-foreground`, `color-border-strong`, `radius-pill`, `radius-round`, `font-sans`, `font-weight-semibold`.
Own variables: `--torph-bubble-slider-max-width` (21.5rem), `-track`, `-fill`, `-bubble`, `-bubble-text`, `-thumb`, `-thumb-edge`, `-focus`, `-value-size` (1.375rem).

## Optimization
One client island. `rAF` loop only while moving. Passive resize observation. Extra dependencies: `torph`, `web-haptics`.

## Variations (document only)
- `RangeShove` (two thumbs): see the `torph-range-shove` instance.
- Other formats: pass `format`, for example currency.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
