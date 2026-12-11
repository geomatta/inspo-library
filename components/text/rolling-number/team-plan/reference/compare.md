# team-plan: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://rolling.kitlangton.dev/> (example "Team plan"). The instance uses the real library (`@kitlangton/rolling-number@0.4.1`), so the digit rolling is the source's own.

| Check | Source | Instance |
|---|---|---|
| Number font size | 36 px price, 11 px seats | 36 px price, 13 px seats (token text-xs) |
| Behaviour | | Slider 1 to 24, default 8 seats = $96; 12 seats = $144 |
| Console errors | none | none |

Differences kept on purpose: seat label 13 px; the suffix glide now uses the source Track and spring (see update below).

Not compared: motion curves frame by frame, real touch devices, reduced-motion path. Font weight is 500 (source 450) and the project font replaces the source font, because only the theme font tokens are allowed.

Update 2026-12-10: the motion now uses the source's critically damped spring (own `spring.ts`, re-implemented from the MIT source, credit in the file). It replaces the earlier CSS curve approximation. Motion curves are not compared frame by frame.
