# torph-slot-auth: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://torph.lochie.me/examples> (demo "slot showcase (auth)"). The instance uses the real library (`torph@0.2.0`), so the text morph is the source's own.

| Check | Source | Instance |
|---|---|---|
| Main text size / weight | scaled with its frame (23.3 px at the source width) | 56.5 px at this container width |
| Page loads, Torph element present | yes | yes |
| Runtime errors after load | none | none |

Differences kept on purpose or not matched: the showcase demos scale with their container; the clock helper file was not available, so 1 beat = 1000 ms is an assumption. Check timing against the live page.

Not compared: frame-by-frame motion, real touch devices and haptics, reduced-motion path. Font weight 700 is shown as 600 where the theme has no bold token, and the project font replaces the source font.

Round 2, 2026-12-11. Timing measured on the live page with MutationObserver on the digit cells, same method on the instance:

| Check | Source | Instance (before) | Instance (now) |
|---|---|---|---|
| Time between code changes | about 2.27 s | 3.5 s | about 2.24 s (the cycle ticks every 160 ms) |
| Stagger between cells | about 72 ms | 70 ms | 70 ms |
| Turn time of one cell | about 650 ms | 900 ms | about 665 ms |

The 1-beat = 1000 ms assumption is replaced by these measured values (defaults 2270 / 650 / 70 ms). Not compared: frame-by-frame motion.
