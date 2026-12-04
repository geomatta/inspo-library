# whos-awake: verification

Round 1, 2026-12-03. Chrome DevTools browser, dev server on localhost. Source: <https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9> (card `clock`, card forced to 444 px wide; both pages measured at a 720 px viewport).

## Measured (source vs instance)

| Value | Source | Instance |
|---|---|---|
| Card size (px) | 444 x 293.7 | 444 x 293.7 |
| Select size(s) (px) | 402.4 x 42 | 402.4 x 42 |
| Card, select and button: colours, font family, size, weight, radius, padding | computed styles compared (colours by colour distance, tolerance 3) | match |

## Behaviour check

Changing the select in the browser updates the card as expected. The page console shows no errors or warnings.

## Known differences

- Awake window 07:00 to 21:00 is inferred and exposed as `awakeFrom` / `awakeUntil`. The big clock uses `clamp(48px, 8vw, 64px)`, so its height depends on the viewport width (same rule as the source).
- Not checked in this round: iOS and real touch devices, forced-colors rendering.

## Files

- `reference/source-picker-open.png`: the source card with its picker open.
- `reference/instance-picker-open.png`: this instance with its picker open.
