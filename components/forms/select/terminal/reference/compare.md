# terminal: verification

Round 1, 2026-12-03. Chrome DevTools browser, dev server on localhost. Source: <https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9> (card `term`, card forced to 444 px wide; both pages measured at a 720 px viewport).

## Measured (source vs instance)

| Value | Source | Instance |
|---|---|---|
| Card size (px) | 444 x 254.4 | 444 x 254.4 |
| Select size(s) (px) | 68 x 23.8 | 68 x 23.8 |
| Card, select and button: colours, font family, size, weight, radius, padding | computed styles compared (colours by colour distance, tolerance 3) | match |

## Fixed in round 1

- Closed select word: ours was amber, source is the terminal green. Now uses the terminal foreground token.

## Behaviour check

Changing the select in the browser updates the card as expected. The page console shows no errors or warnings.

## Known differences

- Deploy step timings (700 ms per step) are a guess.
- Not checked in this round: iOS and real touch devices, forced-colors rendering.

## Files

- `reference/source-picker-open.png`: the source card with its picker open.
- `reference/instance-picker-open.png`: this instance with its picker open.

## Open question

The handwritten hint arrow sits differently from the source when the card is narrower than the source page. Its position at exactly 444 px was not compared in round 1.
