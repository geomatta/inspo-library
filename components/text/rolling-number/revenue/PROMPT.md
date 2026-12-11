# Prompt: Revenue card (Rolling Number "Revenue" example)

Build a `Revenue` React card (`'use client'`) with a currency amount that rolls on change and flashes on increase, using `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling.

1. `pnpm add @kitlangton/rolling-number@0.4.1`. Import `RollingNumber` from `@kitlangton/rolling-number/react` and `@kitlangton/rolling-number/styles.css`.
2. Props: `value`, `heading`, `currency` ("USD"), `locales`, `animated` (true), `flash` (true), `duration` (500), `motionBlur` (true), `className`.
3. Markup: `article` (flex column, gap 12 px, padding 20 px, min-height 13rem, max width `var(--revenue-width, 20rem)`, surface-raised, border, radius-panel). `h2` heading (text-xs, muted). Number box at the bottom (`mt-auto`): 32 px, weight 500, line-height 1.25, tracking -0.055em, tabular numbers, colour `var(--revenue-ink)`.
4. `<RollingNumber value locales format={{style:'currency',currency,maximumFractionDigits:0}} duration motionBlur animated={animated && !reducedMotion} />`.
5. Flash: keep the previous value in a ref. In an effect, when `value` rose and `animated`, `flash` and not reduced motion, run `box.animate([{color:'var(--revenue-flash)'},{color:'var(--revenue-ink)'}],{duration:1800,easing:'ease-out'})`. Cancel a running flash first, and on unmount.
6. CSS variables on the article: `--revenue-ink: var(--color-foreground)`, `--revenue-flash: var(--color-accent)`.
7. Demo (test data): `<Revenue heading="Revenue" value={8240} />` plus a button "Add a $125 sale" (44 px tall) adding 125 and passing `animated: event.detail > 0` (keyboard activation skips the roll).

## Verification
- Click the button: digits roll up by 125 and the number flashes accent, fading to the foreground in 1.8 s.
- Press Enter on the button: value changes without roll or flash.
- DOM text reads "$8,365" style (semantic value present). Reduced motion: no roll, no flash.
- 375 px fits. No console errors.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
