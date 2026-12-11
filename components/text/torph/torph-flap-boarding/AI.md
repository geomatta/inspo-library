# Torph: boarding pass (flap), AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react` with `flap()` from `torph/plugins/flap`). Do not rebuild the flipping. Source demo: "Boarding pass" on https://torph.lochie.me/examples.

## Anatomy
- `div[data-torph=flap-boarding]` is the size container (`container-type: inline-size`, max 34 rem), design unit `u = 100cqw / 900`.
- `[data-part=shadow]`: wrapper with `filter: drop-shadow` for the hairline (the mask would clip a border).
- `[data-part=ticket]` (`article`): flex row, radius 36, raised surface. A `mask` of two radial gradients cuts a notch at top and bottom on the perforation (`--stub` 240, `--notch` 28, `--perforation` 3).
- `[data-part=main]`: padding 52/56, gap 36. Heading (26, caps, tracking 0.08em, muted), route row (112, 700: origin `TextMorph`, plane SVG 64, destination plain text), fields row (gap 80: Gate, Boards).
- `[data-part=stub]`: 240 wide, dashed left border, holds the Seat field (80).
- `[data-part=field]`: mono 60 weight 600 value under a 22 caps label. Each value is `<TextMorph plugins={[flap()]} duration={1000}>`.
- Timeline: a 100 ms interval sets `elapsed % loopDuration`. The current leg is the last with `at <= elapsed`.

## Test data vs component
Component: layout, mask, timeline playback, typed props. Test data in `demo.tsx` only: flight line, airports, `AIRPORTS` time-zone map, legs, labels.

## States
Rest at the first leg. Gate flips B12 to C04 at 1.5 s, time 09:40 to 10:25 at 3 s, seat 14A to 03C at 4.5 s, then the loop restarts. Origin flips from the server fallback to the viewer's airport after hydration. Reduced motion: first leg held.

## Accessibility
Torph keeps a text copy of each value and marks its animated layer aria-hidden, so the values read as plain text. Each value sits next to its label. The plane is decorative unless `planeLabel` is set. Nothing is focusable. The changing values are a demo loop: for real use set the legs from live data and drop the loop (WCAG 2.2.2). Reduced motion: held leg, and the library reads the media query itself.

## SEO and GEO
Gate, time and seat are real text with labels. For a flight reservation a `FlightReservation` JSON-LD block can be added by the host page.

## Animation
The library owns the flip. The wrapper adds no animation.

## Tokens
Project: `color-surface`, `color-surface-raised`, `color-border-strong`, `color-foreground`, `color-muted`, `color-accent`, `font-mono`, `font-sans`, `radius-panel`.
Own variables: `--torph-flap-boarding-card` (default `var(--color-surface-raised)`), `--torph-flap-boarding-accent` (default `var(--color-accent)`).

## Optimization
One client island with a 100 ms interval state. Only `torph` as extra dependency. Mask and filter are static.

## Variations (document only)
- `flap({ glyphs, flips })` to change the drum or the flip count.
- Live updates: drop `legs` timing and pass one current leg.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
