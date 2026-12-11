# time-counter: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://rolling.kitlangton.dev/> (example "Time on this page"). The instance uses the real library (`@kitlangton/rolling-number@0.4.1`), so the digit rolling is the source's own.

| Check | Source | Instance |
|---|---|---|
| Number font size | 144 px | 144 px |
| Behaviour | | Counter ticks from 0 and rolls each change |
| Console errors | none | none |

Differences kept on purpose: the Options panel is left out; minimum size 3rem on phones (source 3.5rem).

Not compared: motion curves frame by frame, real touch devices, reduced-motion path. Font weight is 500 (source 450) and the project font replaces the source font, because only the theme font tokens are allowed.
