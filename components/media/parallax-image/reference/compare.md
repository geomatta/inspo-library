# Parallax image: verification

Round 1, 2026-12-03. Chrome DevTools, dev server on localhost. Source: <https://img-auto-parallax.vercel.app/#breakdown>.

The component uses the real library (`img-auto-parallax@0.3.2`), so the effect is the source's own.

| Check | Result |
|---|---|
| `customElements.get('img-auto-parallax')` | defined after hydration |
| `data-state` after 5 s (WebGPU available) | `ready` |
| Console errors and warnings | none |
| Box size at width 384 | 384 x 512.2, ratio 1.3337 (photo ratio 1.33375) |
| Props used | the source's `App.tsx` example: strength 0.105, focus-depth 0.87, focus-blur 0.4 on hover, smoothing 300, idle sway |

`component-1440.png` shows the demo. Not checked: WebGL fallback path, iOS gyro prompt (needs real devices).
