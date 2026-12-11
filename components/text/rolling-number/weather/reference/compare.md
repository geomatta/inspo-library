# weather: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://rolling.kitlangton.dev/> (example "Weather"). The instance uses the real library (`@kitlangton/rolling-number@0.4.1`), so the digit rolling is the source's own.

| Check | Source | Instance |
|---|---|---|
| Number font size | 36 px | 36 px |
| Behaviour | | Warm up +5: -4.5 to +0.5; Cool down -5. Matches the source |
| Console errors | none | none |

Differences kept on purpose: tint colours use accent and step-reading tokens (the source's pale blue and sand fail contrast); buttons 44 px (source 32 px).

Not compared: motion curves frame by frame, real touch devices, reduced-motion path. Font weight is 500 (source 450) and the project font replaces the source font, because only the theme font tokens are allowed.

Update 2026-12-10: the motion now uses the source's critically damped spring (own `spring.ts`, re-implemented from the MIT source, credit in the file). It replaces the earlier CSS curve approximation. Motion curves are not compared frame by frame.
