# Prompt: Event stream card with a rolling BigInt

Build `EventStream` (React, TypeScript, Tailwind, `'use client'`) using the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling.

1. `pnpm add @kitlangton/rolling-number@0.4.1`. Import `@kitlangton/rolling-number/styles.css` once in the component.
2. Card (`article`): flex column, gap 12 px, padding 20 px, min height about 184 px, border, raised surface, panel radius.
3. `h2` title in small muted text. A decorative aria-hidden line SVG (three small rounded squares with text lines, viewBox 0 0 240 80, stroke 1.5, currentColor, muted) at top 12 px right 16 px, 110 x 37 px.
4. Label (muted, 11 px equivalent), then `<RollingNumber value={bigint} locales="en-US" duration={500} motionBlur animated />`. Number size `clamp(15px, 2vw, 22px)`, tabular numerals, medium weight, tight tracking, margin top 18 px.
5. Two text buttons at the bottom, gap 18 px, min height 44 px: previous (-1n) and next (+1n). State is `{ value, animated }`; `animated = event.detail > 0`, so keyboard activation jumps.
6. Props: title, label, initialValue (bigint), previousLabel, nextLabel, previousAriaLabel, nextAriaLabel, duration, motionBlur, locales, onChange, className. Expose `--event-stream-number-size`.
7. Demo (test data): title "Event stream", label "Event ID · BigInt", start 9007199254740993n, buttons "← Previous" and "Next →", aria-labels "Previous event" and "Next event".

Use only project tokens (`bg-surface-raised`, `border-border`, `text-muted`, `text-foreground`, `rounded-panel`). No default Tailwind palette.

## Verification
- Shows 9,007,199,254,740,993; Next gives ...994 with the last digit rolling; no precision loss.
- Keyboard Enter on a button changes the value with no animation; focus ring visible.
- Screen reader reads the plain number once.
- Reduced motion: no rolling. 375 px: no overflow, buttons at least 44 px high.
