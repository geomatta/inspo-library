# odometer-scrub: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://rolling.kitlangton.dev/> (example "Odometer, continuous input"). The instance uses the real library (`@kitlangton/rolling-number@0.4.1`), so the digit rolling is the source's own.

| Check | Source | Instance |
|---|---|---|
| Number font size | 36 px | 36 px |
| Behaviour | | Slider drives the value: 48,210 km to 60,000 km at half range |
| Console errors | none | none |

Differences kept on purpose: slider is 44 px tall (source 20 px) with native range styling.

Not compared: motion curves frame by frame, real touch devices, reduced-motion path. Font weight is 500 (source 450) and the project font replaces the source font, because only the theme font tokens are allowed.
