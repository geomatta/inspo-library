# Prompt: Odometer scrub (React, Tailwind)

Build an `OdometerScrub` card with the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the wheels. Source look: the "Scrub" example on https://rolling.kitlangton.dev/.

1. `pnpm add @kitlangton/rolling-number@0.4.1`. In a `'use client'` file import `RollingNumber` from `@kitlangton/rolling-number/react` and `@kitlangton/rolling-number/styles.css`.
2. Layout, a column with 12 px gap: heading (muted, 11-13 px); a metric block with a muted label and the number at 36 px, weight 400, letter spacing -0.055em, tabular digits; at the bottom a label with the hint (muted) above a full-width range input.
3. Number: `<RollingNumber value={value} format={{ style: 'unit', unit: 'kilometer', unitDisplay: 'short', maximumFractionDigits: 0 }} duration={160} motionBlur animated={animated} />`. Set CSS variable `--rn-blur: 2.4` on the wrapper.
4. Slider: `<input type="range" min=0 max=120000 step=1 aria-label="Distance">`, 44 px tall, theme accent colour, `touch-action: pan-y`.
5. `animated` is true only while a pointer drag is active. Keep a ref: set on pointerdown, clear on pointerup, pointercancel, blur and keydown. In `onChange` store `{ value, animated: ref.current }`.
6. Props: heading, metricLabel, hint, inputLabel, min, max, step, defaultValue, format, locales, duration, motionBlur, headingAs, onValueChange, className. Test data (Scrub, "Odometer · continuous input", 48210, hint text) goes in the demo only.
7. Use only project theme tokens. Own CSS variables: `--odometer-scrub-size`, `--odometer-scrub-blur`.
8. No assets.

## Verification
- Initial text reads "48,210 km".
- Drag the thumb fast: wheels follow without restarting, blur visible, no lag build-up.
- Arrow keys: the value jumps at once.
- Tab shows a visible focus ring. 375 px: slider and number fit, touch drag works.
- Reduced motion: no rolling. DOM holds the number as real text.
