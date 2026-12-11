# torph-streaming: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://torph.lochie.me/examples> (demo "Streaming"). The instance uses the real library (`torph@0.2.0`), so the text morph is the source's own.

| Check | Source | Instance |
|---|---|---|
| Main text size / weight | 15 px / 500 | 15 px / 500 |
| Page loads, Torph element present | yes | yes |
| Runtime errors after load | none | none |

Differences kept on purpose or not matched: 44 px pause button added (WCAG 2.2.2); the source has none.

Not compared: frame-by-frame motion, real touch devices and haptics, reduced-motion path. Font weight 700 is shown as 600 where the theme has no bold token, and the project font replaces the source font.
