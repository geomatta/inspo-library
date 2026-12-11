# Prompt: bar chart with an odometer readout

Build `Chart` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT) and its `odometer` plugin. Do not re-create the roll.

1. `pnpm add torph@0.2.0`. Import `{ TextMorph } from 'torph/react'` and `{ odometer } from 'torph/plugins/odometer'`. Make `const ROLL = [odometer()]` at module level.
2. Root: flex column, space between, gap 24 px, padding 20 px, full width.
3. Readout: `<TextMorph ease={{ stiffness: 150, damping: 19, mass: 1.2 }} plugins={ROLL}>{value}</TextMorph>`, 28 px semibold, line height 1.15. Under it a caption (11 px medium muted) holding `<TextMorph duration={100}>{caption}</TextMorph>`.
4. Bars: `div` with `role="slider"`, `tabIndex={0}`, `aria-label`, `aria-valuemin={0}`, `aria-valuemax={last}`, `aria-valuenow={active}`, `aria-valuetext="{label}, {value}"`. Flex, align end, gap 3 px, height 56 px, `cursor: ew-resize`, `touch-action: pan-y`, visible focus outline (offset 6 px). One aria-hidden `span` per item: flex 1, top corners 2 px radius, height `value / max * 100%`, colour fade 150 ms. Active bar `--torph-chart-active` (foreground), others `--torph-chart-bar` (border).
5. State: `active` starts on the last bar; `taken` false. Autoplay: every 1100 ms `active = (active + 1) % length` until `taken`. Pointer down selects `floor((x - left) / width * length)`; pointer move scrubs unless `pointerType === 'touch'`. Any input sets `taken`. Keys: Left or Down minus 1, Right or Up plus 1, Home 0, End last, all clamped, `preventDefault`.
6. Reduced motion (media query, `useSyncExternalStore`, server value false): no autoplay, no bar transition.
7. Props: `data` (`{ label, value }[]`), `formatValue`, `formatCaption`, `sliderLabel`, `interval`, `className`.
8. Demo (test data): months January to December with 4120, 3840, 5230, 4780, 6150, 5890, 7240, 6870, 7590, 8120, 7430, 9210; readout `$9,210` style with `toLocaleString('en')`; caption `{month} revenue`; slider label "Month". Neutral container (raised surface, border, panel radius).

Use only project tokens. No default Tailwind palette.

## Verification
- Starts on December ($9,210), then steps each 1.1 s and the digits roll like an odometer, each place turning through its digits.
- Hovering across the bars scrubs; after the first input autoplay stops. Tapping on touch selects.
- Arrow keys, Home and End work; focus ring visible; screen reader says "December, $9,210".
- Reduced motion: no autoplay. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
