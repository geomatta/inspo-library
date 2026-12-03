# shop-sign: verification

Round 1, 2026-12-03. Chrome DevTools browser, dev server on localhost. Source: <https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9> (card `type`, card forced to 444 px wide; both pages measured at a 720 px viewport).

## Measured (source vs instance)

| Value | Source | Instance |
|---|---|---|
| Card size (px) | 444 x 332.9 | 444 x 332.9 |
| Select size(s) (px) | 404 x 44.6 | 404 x 44.6 |
| Card, select and button: colours, font family, size, weight, radius, padding | computed styles compared (colours by colour distance, tolerance 3) | match |

## Fixed in round 1

- Input height: ours was 44px, source 40.8px. The 44px minimum now applies on `pointer: coarse` only.

## Behaviour check

Changing the select in the browser updates the card as expected. The page console shows no errors or warnings.

## Known differences

- Hint hides once the user types (inferred).
- Not checked in this round: iOS and real touch devices, forced-colors rendering.

## Files

- `reference/source-picker-open.png`: the source card with its picker open.
- `reference/instance-picker-open.png`: this instance with its picker open.
