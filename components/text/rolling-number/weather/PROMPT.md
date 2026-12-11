# Prompt: Weather card with a rolling temperature

Build `Weather` (React, TypeScript, Tailwind, `'use client'`) using the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling.

1. `pnpm add @kitlangton/rolling-number@0.4.1`. Import `@kitlangton/rolling-number/styles.css` once.
2. Card (`article`): flex column, gap 12 px, padding 20 px, min height about 184 px, border, raised surface, panel radius. Add `data-temperature-trend`.
3. `h2` title (small, muted). Decorative aria-hidden line cloud-with-rain SVG (viewBox 0 0 120 110, stroke 1.5, muted) at top 12 px right 14 px, 54 x 50 px.
4. City label (muted, 11 px), then `<RollingNumber value={temp} format={{ style: 'unit', unit: 'celsius', signDisplay: 'exceptZero', minimumFractionDigits: 1, maximumFractionDigits: 1 }} locales="en-US" duration={500} motionBlur animated />`. Size 36 px, tabular, medium weight, tight tracking.
5. Colour tint on the number: none at start, `--weather-warm` after plus, `--weather-cool` after minus; transition `color` 0.65 x duration. Defaults: accent and step-reading tokens (source pale colours `#f0dcc0` and `#c4d8f0` fail contrast on a light surface).
6. Two square buttons at the bottom, 44 x 44 px, gap 8 px, group aria-label: minus (aria-label "Cool down", value - 5) and plus (aria-label "Warm up", value + 5). `animated = event.detail > 0`.
7. Props: title, city, initialValue, step, controlsLabel, coolLabel, warmLabel, duration, motionBlur, locales, onChange, className. Expose `--weather-number-size`, `--weather-warm`, `--weather-cool`.
8. Demo (test data): "Weather", "Reykjavík", start -4.5.

Use only project tokens. No default Tailwind palette.

## Verification
- Shows -4.5 with the unit. Plus gives +0.5 (sign flips, digits roll), plus again +5.5; minus goes back.
- Tint changes with the last direction. Keyboard activation jumps with no animation; focus ring visible.
- Reduced motion: no rolling, no tint transition. 375 px: no overflow, buttons 44 px.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
