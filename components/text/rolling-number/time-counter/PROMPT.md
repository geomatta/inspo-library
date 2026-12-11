# Prompt: Time counter (Rolling Number hero example)

Build a `TimeCounter` React component showing the time spent on the page in milliseconds, with rolling digits, using the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling.

1. `pnpm add @kitlangton/rolling-number@0.4.1`. In `index.tsx` (`'use client'`) import `RollingNumber` from `@kitlangton/rolling-number/react` and `@kitlangton/rolling-number/styles.css`.
2. Props: `label` (required, sr-only text before the value), `tickMs` (33), `duration` (500), `motionBlur` (true), `direction` (`auto`), `locales`, `className`.
3. State `elapsed` (ms). An effect starts `performance.now()`, runs `setInterval` every `tickMs` that sets `Math.floor(performance.now() - start)`, skips while `document.hidden`, and also ticks on `visibilitychange`. Clean up both.
4. Render a `div` with `role="timer"` and `aria-live="off"`, then `<span class="sr-only">{label} </span>`, then `<RollingNumber value={elapsed} locales format={{style:'unit',unit:'millisecond',unitDisplay:'short',maximumFractionDigits:0}} duration animated={!reducedMotion} motionBlur direction />`.
5. Look: centered, `font-size: var(--time-counter-size)` default `clamp(3rem, 12.4vw, 9rem)`, weight 500, line-height 1.25, letter-spacing -0.065em, `font-variant-numeric: tabular-nums lining-nums`, padding `.05em .08em .12em` around the number, vertical padding 36 px, `justify-content: safe center`. The unit glyphs ("ms") use `--time-counter-unit` (default `var(--color-muted)`) via a CSS file selecting `[data-time-counter] .rn-slot[data-rn-key^="unit:"]`.
6. `animated` is false when `prefers-reduced-motion: reduce` matches (live with a media listener).
7. Use only project theme tokens (`text-foreground`, `color-muted`). Demo: `<TimeCounter label="Time on this page:" />` inside `rounded-panel border border-border bg-surface-raised` container (test data stays in the demo).

## Verification
- Digits roll while time passes; the value reads like "1,234 ms" with a muted unit.
- Screen reader or DOM text contains "Time on this page: ... ms"; no announcement every tick.
- Switch tabs and back: no stuck animation, value correct.
- 375 px: number fits without horizontal scroll. Reduced motion: plain text updates.
- No console errors. No Tailwind default palette classes.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
