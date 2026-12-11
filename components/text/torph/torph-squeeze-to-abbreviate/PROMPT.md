# Prompt: Torph squeeze to abbreviate

Build `SqueezeToAbbreviate` (React, TypeScript, Tailwind, `'use client'`) using the real libraries `torph@0.2.0` (`TextMorph` from `torph/react`, MIT) and `web-haptics@0.0.6`. Do not re-create the morph. `pnpm add torph@0.2.0 web-haptics@0.0.6`.

1. Row 4 rem high, flex stretch: cell then handle.
2. Cell: `box-sizing: content-box`, flex centre, overflow hidden, padding 0 14 px, sunken surface, border (not on the right), left radius. Width set by JS each frame.
3. Text span: `inline-flex`, 16 px, weight 500, nowrap, foreground, holding `<TextMorph>{forms[form]}</TextMorph>`. Put the type on this span: it is measured. Never scale it.
4. Handle: `span role="slider"`, 12 px wide, border-colour background, right radius, 2 x 16 px muted grip (accent on hover), `touch-action: none`, `ew-resize`, 44 px hit area, visible focus ring. Pointer capture, `from = clientX - width`, width = clientX - from while grabbed.
5. Measure the natural width of each form once (hidden probe span with the same font). Start width = longest + 16. Clamp width to `shortest` .. `longest + 24`. Form = first one with `natural <= width`.
6. Spring per fixed 60 Hz step: `vel = (vel + (target - width) * 0.22) * 0.66`. On release target = current width. Parked when settled.
7. On form change: set state, haptic `selection`.
8. Idle loop: every 3000 ms toggle target between `longest + 24` and `shortest`. Off after first touch and under reduced motion.
9. Keyboard: Arrow Left and Right move the target by 24 px. `aria-valuemin` 0, `aria-valuemax` forms - 1, `aria-valuenow` forms - 1 - form, `aria-valuetext` the phrase.
10. Props: forms, stiffness, damping, interval, label, className. Own variables `--torph-squeeze-size`, `--torph-squeeze-height`.
11. Demo (test data): `['3 hours 24 minutes ago', '3 hr 24 min ago', '3h 24m ago', '3h ago', 'now']`, label "Column width", in a neutral raised panel.

Use only project tokens. No default Tailwind palette.

## Verification
- Starts at "3 hours 24 minutes ago". Idle loop squeezes to "now" and back, text morphing, never clipped mid-form.
- Drag steps through all five forms with haptic ticks. Release springs.
- Arrow keys work. Focus ring visible. Reduced motion: no loop, no morph. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
