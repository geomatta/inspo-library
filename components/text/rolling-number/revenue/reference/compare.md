# revenue: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://rolling.kitlangton.dev/> (example "Revenue"). The instance uses the real library (`@kitlangton/rolling-number@0.4.1`), so the digit rolling is the source's own.

| Check | Source | Instance |
|---|---|---|
| Number font size | 32 px | 32 px (fixed from 36 after this check) |
| Behaviour | | Add a sale: $8,240 to $8,365, flash on increase |
| Console errors | none | none |

Differences kept on purpose: flash starts at the accent token so it shows on light and dark themes.

Not compared: motion curves frame by frame, real touch devices, reduced-motion path. Font weight is 500 (source 450) and the project font replaces the source font, because only the theme font tokens are allowed.
