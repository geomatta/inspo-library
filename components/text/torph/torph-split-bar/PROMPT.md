# Prompt: Torph split bar

Build `SplitBar` (React, TypeScript, Tailwind, `'use client'`) using the real libraries `torph@0.2.0` (`TextMorph` from `torph/react`, MIT) and `web-haptics@0.0.6` (`useWebHaptics`). Do not re-create the morph. `pnpm add torph@0.2.0 web-haptics@0.0.6`.

1. Bar: flex row, height 4 rem, full width of its container, `align-items: stretch`. Children: left side, grip, right side.
2. Sides: flex, centered vertically, overflow hidden, padding 0 14 px, 22 px bold (700) tabular nowrap. Left: radius 12 px on the left, accent background, accent-foreground text, content at the start. Right: radius on the right, border-colour background, foreground text, content at the end. `flex-grow` is `split` and `1 - split`.
3. Each side holds `<TextMorph>` with `$` plus the amount, `toLocaleString('en')`. Left amount is `round(budget * split)`, right is `budget - left`.
4. Grip: `span role="slider"`, 12 px wide, `touch-action: none`, `col-resize` cursor, 2 x 24 px centred muted pill. Hit area 44 px wide. Pointer capture on down. Visible focus ring.
5. Physics: fixed 60 Hz step loop, parked at rest. Spring `vel = (vel + (target - split) * 0.24) * 0.56`. While dragging, split = clamp((clientX - barLeft) / barWidth, 0.14, 0.86). On release target = current split, haptic `selection`, spring settles. React state `split` only changes when the rounded value (0.01) changes.
6. Idle loop: every 2600 ms target the next split of `[0.64, 0.28, 0.5, 0.83]`. Stop it for good after the first touch. Off under reduced motion.
7. Keyboard: Arrow Left and Right move the target by 0.04. `aria-valuemin` 0, `aria-valuemax` budget, `aria-valuenow` left, `aria-valuetext` both amounts.
8. Props: budget, initialSplit, splits, minShare, interval, format, label, className. Own variable `--torph-split-bar-size`.
9. Demo (test data): budget 1000, splits above, label "Split", inside a neutral raised panel.

Use only project tokens. No default Tailwind palette.

## Verification
- Starts at $640 and $360. Idle loop moves it every 2.6 s and the digits morph.
- Drag moves the split 1:1, clamped. Release springs and ticks. Idle loop stays off afterwards.
- Arrow keys work, focus ring visible, tap target 44 px.
- Reduced motion: no idle loop, no morph. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
