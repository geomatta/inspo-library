# Prompt: Earned balance with an odometer roll

Build `Earned` (React, TypeScript, Tailwind, `'use client'`) with the real library `torph@0.2.0` (MIT) and its plugin `torph/plugins/odometer`. Do not re-create the roll.

1. `pnpm add torph@0.2.0`.
2. Root `div`: flex column, items centred, gap 6 px.
3. `<TextMorph ease="cubic-bezier(0.42, 0, 0.58, 1)" duration={950} plugins={plugins}>` with `plugins = useMemo(() => [odometer()], [])`. Style: 24 px, weight 600, line height 1.35, tabular figures, foreground colour. Expose `--earned-figure-size`.
4. Text: `` `${prefix}${(deposit + earned).toLocaleString(locales, { minimumFractionDigits: 8, maximumFractionDigits: 8 })}` ``.
5. Accrual: `perSecond = deposit * apy / 31_536_000`. A client-only `setInterval` every 1000 ms sets `earned = ((Date.now() - start) / 1000) * perSecond`. Start at 0 so server and first paint agree. No accrual under reduced motion.
6. Caption under the figure: 11 px, weight 500, muted.
7. Props: `deposit`, `apy`, `caption`, `prefix` ($), `fractionDigits` (8), `locales` (en), `duration` (950), `ease`, `tickMs` (1000), `className`.
8. Demo (test data, in `demo.tsx` only): deposit 1204.42172398, apy 0.0418, caption `4.18% APY · accruing every second`. Neutral raised container.

Use only project tokens. No default Tailwind palette.

## Verification
- Starts at $1,204.42172398. The last digits roll every second, high digits rarely.
- Width does not jitter (tabular). Screen reader copy exists and is not a live region.
- Reduced motion: no accrual, no roll. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
