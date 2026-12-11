# Prompt: hex colour with a morphing code

Build `HexColour` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `TextMorph` from `torph/react`. No plugin.
2. Root: flex column, centred, gap 20 px, full width.
3. Value row: monospace (`font-mono`, regular weight), 24 px, line height 1.35, the text colour is the current hex value, `transition: color 100ms ease` (none under reduced motion). Inside: `<TextMorph>{value}</TextMorph>`.
4. Below, a `role="group"` grid, 4 columns by default. One `button` per colour: 44 x 44 px, with a 28 x 28 px rounded swatch inside filled with the colour. `aria-label` is the hex code, `aria-pressed` marks the selected one. Selected: 2 px outline, 2 px offset, foreground colour. Active press: scale 0.96. Transition 100 ms `cubic-bezier(0.19, 1, 0.22, 1)` on scale and outline colour. Visible focus ring.
5. Props: `colours`, `groupLabel`, `swatchLabel`, `initialIndex`, `columns`, `onChange`, `className`. Expose `--torph-hex-colour-size` (default 1.5rem).
6. Demo (test data): twelve hues 0 to 330 degrees at fixed saturation and lightness, computed to hex (`#RRGGBB`, uppercase). Group label "Hue". Put the demo in a neutral container (raised surface, border, panel radius).

Use only project tokens. No default Tailwind palette.

## Verification
- Picking a swatch morphs the code (characters change in place) and recolours the text in about 100 ms.
- Selected swatch shows the outline. Keyboard Tab and Enter or Space work, focus ring visible.
- The DOM has the hex code as readable text.
- Reduced motion: no morph, no colour transition. 375 px: no overflow, 44 px targets.
