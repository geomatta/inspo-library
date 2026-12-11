# Prompt: Pull-to-count chip with a morphing number

Build `PullToCount` (React, TypeScript, Tailwind project tokens, `'use client'`) using `torph@0.2.0` and `web-haptics@0.0.6`. Do not re-create the morph.

1. `pnpm add torph@0.2.0 web-haptics@0.0.6`. Use `TextMorph` from `torph/react` and `useWebHaptics` from `web-haptics/react`.
2. Layout: width 100%, max width 320 px. Track 56 px high, centred. Rail 4 px high, inset 40 px each side, border colour, pill radius, with a 4 x 14 px muted notch at the middle. Chip: accent background, panel radius, padding 8 px 18 px, min 44 x 44 px, `touch-action: none`, grab cursor. Value: 24 px semibold, tabular, accent-foreground colour, true minus sign (U+2212).
3. Chip is `role="spinbutton"`, `tabIndex 0`, aria-label, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`. Content: `<TextMorph>{signed(value)}</TextMorph>`.
4. Physics in a fixed-step loop (60 Hz, parks when still): pointer down captures the pointer and sets `grabbed`; move sets `offset = 74 * tanh((clientX - from) / 74)`; while grabbed every step does `count += sign(p) * p * p * 30 / 60` with `p = offset / 74`, clamped to min and max; on release `vel = (vel - offset * 0.3) * 0.55; offset += vel` until `|vel| < 0.05` and `|offset| < 0.1`.
5. Paint: `transform: translateX(offset) scale(1 + t * 0.22, 1 - t * 0.13)` with `t = |offset| / 74`. When `round(count)` changes: set state, call `onChange`, haptic `selection`.
6. Mount: set `offset = 34` so the chip wobbles without counting (skip when reduced motion).
7. Keyboard: arrows left and down -1, right and up +1, PageDown -25, PageUp +25, preventDefault.
8. Reduced motion (`matchMedia('(prefers-reduced-motion: reduce)')`): no nudge, offset snaps to 0 on release.
9. Props: label, min (-199), max (999), onChange, className. Own variables `--torph-pull-to-count-*`.
10. Demo (test data): label "Quantity", start 0, in a raised panel.

Use only project tokens. No default Tailwind palette.

## Verification
- On load the chip wobbles once and the number stays 0.
- Pull right and hold: the number rises faster the further you pull. Pull left: negative with a minus sign. Release: chip springs back.
- Arrow keys and page keys change the value. Focus ring visible.
- Reduced motion: no wobble. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
