# Prompt: Rolling invoice total (React, Tailwind)

Build an `Invoice` card component using the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling wheels. Source look: the "Invoice" example on https://rolling.kitlangton.dev/.

1. `pnpm add @kitlangton/rolling-number@0.4.1`. In a `'use client'` file import `RollingNumber` from `@kitlangton/rolling-number/react` and `@kitlangton/rolling-number/styles.css`.
2. Layout, a column with 12 px gap:
   - Heading (11-13 px, muted).
   - Row: a 30 x 36 px line-drawing document icon (muted, 1.5 stroke), then a column with the title (13 px, medium) and the description (11-13 px, muted), gap 10 px.
   - Row, baseline aligned, space between: muted label "Total", and the number at 30 px, weight 400, letter spacing -0.055em, tabular digits.
   - A currency switch: group with padding 3 px, small radius, sunken background, buttons in mono font, 44 px tall.
3. Number: `<RollingNumber value={1987.65} format={{ style: 'currency', currency }} duration={500} motionBlur animated={animated} />`.
4. Switch: `role="group"` with a label, `<button aria-pressed>` per code (USD, EUR, JPY, GBP). One pill slides under the pressed button: set `transform: translateX(offsetLeft)` and `width` in a layout effect, enable the CSS transition (transform and width, 500 ms, ease-out) only after the first frame.
5. `animated` is true for pointer clicks (`event.detail > 0`) and false for keyboard activation.
6. Props: heading, title, description, totalLabel, amount, currencies, defaultCurrency, switchLabel, locales, duration, motionBlur, headingAs, onCurrencyChange, className. Test data (INV-0042, Design services, 1987.65, the codes) goes in the demo only.
7. Use only project theme tokens. Own CSS variables: `--invoice-total-size`, `--invoice-segment-height`, `--invoice-duration`.
8. No assets.

## Verification
- Click EUR, JPY, GBP: symbol and digits roll; JPY shows no decimals.
- Keyboard Enter or Space on a button: value changes at once, pill moves.
- Tab shows a visible focus ring. Buttons are at least 44 px tall.
- Reduced motion: no roll, no pill slide.
- DOM holds the total as real text. 375 px: card fits without overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
