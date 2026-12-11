# Prompt: Torph squishy number

Build `SquishyNumber` (React, TypeScript, Tailwind, `'use client'`) using the real libraries `torph@0.2.0` (`TextMorph` from `torph/react`, MIT) and `web-haptics@0.0.6`. Do not re-create the morph. `pnpm add torph@0.2.0 web-haptics@0.0.6`.

1. Row 4 rem high, flex stretch: box then handle.
2. Box: `box-sizing: content-box`, flex centre, overflow hidden, padding 0 14 px, sunken surface, border (not on the right), left radius. Width set by JS each frame.
3. Text span: `inline-flex`, `transform-origin: left center`, 32 px, weight 700, tabular, nowrap, foreground. Holds `<TextMorph>{forms[form]}</TextMorph>`. Put the type on this span: it is measured.
4. Handle: `span role="slider"`, 12 px wide, border-colour background, right radius, 2 x 16 px muted grip (accent on hover), `touch-action: none`, `ew-resize`, 44 px hit area, visible focus ring. Pointer capture, `from = clientX - width`, width = clientX - from while grabbed.
5. Measure the natural width of each form once (hidden probe span with the same font). Clamp width to `last * 0.84` .. `first * 1.15`. Form = first one with `natural * 0.84 <= width`.
6. Spring per fixed 60 Hz step: `vel = (vel + (target - width) * 0.2) * 0.62`. At rest, if width differs from the natural width of the current form, retarget to it. Parked when settled.
7. Squash: `k = clamp(width / natural[form], 0.84, 1.15)`, `transform: scaleX(k) scaleY(1 + (1 - k) * 0.35)`. Skip under reduced motion.
8. On form change: set state, haptic `selection`.
9. Idle loop: every 3400 ms toggle target between `first * 1.15` and `last * 0.84`. Off after first touch and under reduced motion.
10. Keyboard: Arrow Left and Right move the target by 24 px. `aria-valuemin` 0, `aria-valuemax` forms - 1, `aria-valuenow` forms - 1 - form, `aria-valuetext` the form.
11. Props: forms, floor, ceiling, stiffness, damping, interval, label, className. Own variable `--torph-squishy-number-size`.
12. Demo (test data): `['1,248,392', '1,248K', '1.2M', '1M']`, label "Width", in a neutral raised panel.

Use only project tokens. No default Tailwind palette.

## Verification
- Starts at 1,248,392. Idle loop squeezes to 1M and back, digits morphing, figure squashing on the way.
- Drag squashes the figure and gives at the thresholds, with a haptic tick. Release springs to a natural width.
- Arrow keys work. Focus ring visible. Reduced motion: no loop, no squash. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
