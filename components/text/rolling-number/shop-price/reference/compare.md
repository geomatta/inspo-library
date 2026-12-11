# shop-price: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://rolling.kitlangton.dev/> (example "Shop"). The instance uses the real library (`@kitlangton/rolling-number@0.4.1`), so the digit rolling is the source's own.

| Check | Source | Instance |
|---|---|---|
| Number font size | 32 px (revenue number) | 32 px |
| Behaviour | | Buy adds a sale: $8,240 to $8,365 |
| Console errors | none | none |

Differences kept on purpose: Buy button 44 px tall (source 32 px) for the tap-target rule; the shirt drawing is the source's inline SVG, licence not stated, replace before product use.

Not compared: motion curves frame by frame, real touch devices, reduced-motion path. Font weight is 500 (source 450) and the project font replaces the source font, because only the theme font tokens are allowed.
