# Torph: hex colour, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, default morph, no plugin). Do not rebuild the morph. Source demo: "HexColour" on https://torph.lochie.me/examples.

## Anatomy
- Root `div` (flex column, centred, gap 20 px).
- Value row: monospace hex code in a `TextMorph`, text colour set to the hex value, `color` transition 100 ms.
- Swatch group (`role="group"`, grid, default 4 columns): one `button` per colour, 44 px square, with a 28 px swatch inside.
- State: selected index. Selected swatch has a 2 px outline with 2 px offset. Press scales the swatch to 0.96.
- Swatch easing `cubic-bezier(0.19, 1, 0.22, 1)` at 100 ms: the library's default, so the colour lands with the characters.

## Test data vs component
Component: layout, style, behaviour, typed props (`colours`, `groupLabel`, ...). Test data in `demo.tsx` only: the twelve hues (hue 0 to 330, saturation and lightness fixed) and the group label.

## States
Rest, pressed (scale 0.96), selected (outline), focus-visible (accent outline).

## Accessibility
Torph keeps an accessible copy of the text and hides the animated layer (`aria-hidden`); do not wrap it in another `aria-hidden`. Swatches are real `button`s with `aria-pressed` and the hex code as `aria-label`; the group has a label. 44 px tap targets. The selection is shown by the outline, not by colour alone. Contrast of the code against the surface depends on the colour and is not guaranteed. Reduced motion: library morph handles it; swatch and colour transitions use `motion-reduce:transition-none`.

## SEO and GEO
The hex code is plain text in the DOM. Nothing indexable beyond that.

## Animation
Morph: library. Colour: `color` 100 ms. Swatch: `scale` and `outline-color` 100 ms. Interruptible (CSS transitions).

## Tokens
Project: `color-foreground`, `color-accent`, `radius-control`, `radius-card`, `font-mono`, `font-weight-regular`.
Own variable: `--torph-hex-colour-size` (default 1.5rem, source 24 px).

## Optimization
One small client island. Only `torph` as extra dependency.

## Variations (document only)
- Slider instead of swatches: map the slider value to a hue and pass the hex to `TextMorph`.
- Other colour formats (rgb, hsl): change the string given to `TextMorph`.
