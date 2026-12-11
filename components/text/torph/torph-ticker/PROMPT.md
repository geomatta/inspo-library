# Prompt: live ticker with a scrolling sparkline

Build `Ticker` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `{ TextMorph } from 'torph/react'`.
2. Root `div` (`role="group"`, aria-label): flex column, gap 16 px, padding 24 px, full width.
3. SVG, viewBox `0 0 100 32`, `preserveAspectRatio="none"`, aria-hidden, display block, height 52 px. Contents: linearGradient (top stop opacity 0.14, bottom 0) filling an area path, and a line path (stroke opacity 0.7, width 1.5, round caps and joins, `vectorEffect="non-scaling-stroke"`), both inside a `g` that is translated.
4. Series: 20 visible slots plus 2 spare (22 points), slot width 5 viewBox units, one sample per 420 ms. First draw is a fixed sine shape around the baseline (so server and client agree). Samples: `drift = drift * 0.72 + (rand - 0.5) * 0.02`; `value = max(baseline * 0.131, round(value * (1 + drift) + (baseline - value) * 0.04))`.
5. Line: Catmull-Rom spline to cubic Beziers with y mapped into 2..30 between min and max. The y range eases toward the data: outward tau 140 ms, inward 800 ms (`1 - exp(-dt/tau)`).
6. Animation loop: `requestAnimationFrame`, dt clamped to 64 ms. Scroll `translate(-(carry / 420) * 5)` on the `g`, linear, when a sample lands carry resets and the array shifts in the same frame. Write `d`, `transform` and colours straight to the SVG nodes, not React state.
7. Tint: least-squares slope across the window, eased with tau 500 ms, times 1.6, clamped. Colour is `color-mix(in srgb, rising or falling k%, neutral)`; set it with `style.stroke` and `style.stopColor`. Own variables `--torph-ticker-rising` (step-live), `--torph-ticker-falling` (danger), `--torph-ticker-neutral` (muted).
8. Stats row (flex, items end, space between). Left: `<TextMorph>` with the count (`>= 1000` shows one decimal and K, for example 7.2K) and a caption. Right (right aligned): `<TextMorph ease={{ stiffness: 150, damping: 19, mass: 1.2 }}>` with the percent (`+12.4%`, one decimal, "+" when above 0), coloured falling when below 0 else rising, and a caption. Figures 28 px semibold, line height 1.15; captions 11 px medium muted.
9. Right figure updates every second sample: `change = prev * 0.9 + changeDrift`, `changeDrift = changeDrift * 0.8 + (rand - 0.5) * 1.6`.
10. Reduced motion (media query, `useSyncExternalStore`, server value false): no loop; the first frame stays.
11. Props: `baseline`, `initialChange`, `valueLabel`, `changeLabel`, `label`, `className`. Demo (test data): 7240, 12.4, "Requests / min", "vs. last week". Neutral container (raised surface, border, panel radius).

Use only project tokens. No default Tailwind palette.

## Verification
- Line scrolls left smoothly with no seam; the wash and line tint shift between the rising and falling colours.
- Count shows like 7.2K and morphs; the percent morphs and changes colour and sign across zero.
- No React render per frame (check the profiler: renders about every 840 ms).
- Reduced motion: nothing moves. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
