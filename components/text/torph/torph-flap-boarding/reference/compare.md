# torph-flap-boarding: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://torph.lochie.me/examples> (demo "flap showcase (boarding)"). The instance uses the real library (`torph@0.2.0`), so the text morph is the source's own.

| Check | Source | Instance |
|---|---|---|
| Main text size / weight | scaled with its frame (25 / 13.4 / 17.9 px) | 67.5 / 36.2 / 48.2 px, same 2.7x ratio |
| Page loads, Torph element present | yes | yes |
| Runtime errors after load | none | none |

Differences kept on purpose or not matched: same clock assumption as slot-auth. Check timing against the live page.

Not compared: frame-by-frame motion, real touch devices and haptics, reduced-motion path. Font weight 700 is shown as 600 where the theme has no bold token, and the project font replaces the source font.

Round 2, 2026-12-11. Timing measured on the live page by sampling the hidden text of each field every 50 ms, same method on the instance:

| Check | Source | Instance (before) | Instance (now) |
|---|---|---|---|
| Cues (gate, time, seat) | 0, about 1.0, 2.0, 2.9 s | 0, 1.5, 3.0, 4.5, 6.0 s | 0, 1.0, 2.0, 3.0 s |
| Loop length | about 4.88 s | 7.5 s | 4.875 s (measured 4.9 s) |
| Flip time per field | about 1 s | 1 s | 1 s |

The 1-beat = 1000 ms assumption is replaced by these measured values. Not compared: frame-by-frame motion.
