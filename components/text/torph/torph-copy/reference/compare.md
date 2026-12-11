# torph-copy: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://torph.lochie.me/examples> (demo "ExampleCopy"). The instance uses the real library (`torph@0.2.0`), so the text morph is the source's own.

| Check | Source | Instance |
|---|---|---|
| Main text size / weight | 16 px / 500 | 16 px / 500 |
| Page loads, Torph element present | yes | yes |
| Runtime errors after load | none | none |

Differences kept on purpose or not matched: it is a real button that copies and stops the cycle; the source is bare text in a corner block.

Not compared: frame-by-frame motion, real touch devices and haptics, reduced-motion path. Font weight 700 is shown as 600 where the theme has no bold token, and the project font replaces the source font.
