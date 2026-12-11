# Prompt: Upload progress card with a rolling percent

Build `UploadProgress` (React, TypeScript, Tailwind, `'use client'`) using the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling.

1. `pnpm add @kitlangton/rolling-number@0.4.1`. Import `@kitlangton/rolling-number/styles.css` once.
2. Card (`article`): flex column, gap 12 px, padding 20 px, min height about 184 px, border, raised surface, panel radius.
3. `h2` title (small, muted). File row, margin top 8 px, gap 12 px: line SVG file icon with a play triangle (36 x 44 px, viewBox 0 0 96 112, stroke 1.5, muted), then a column with the file name (13 px, medium) and meta (11 px, muted), then the rolling percent pushed right (32 px, tabular, tight tracking).
4. `<RollingNumber value={progress} format={{ style: 'percent', maximumFractionDigits: 0 }} locales="en-US" duration={500} motionBlur animated />`, value 0 to 1.
5. Bar: 3 px high, rounded, sunken surface track, accent fill with `transform: scaleX(progress)`, origin left, transition on transform (duration, easing = the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing), none when `animated` is false or reduced motion. aria-hidden.
6. Buttons at the bottom, gap 18 px, min height 44 px: "Upload chunk" (filled, adds 0.1, capped at 1; disabled and reading "Uploaded" at 1) and "Restart" (text button, sets 0, aria-label "Restart upload"). `animated = event.detail > 0`.
7. Props: title, fileName, fileMeta, initialProgress, chunk, chunkLabel, doneLabel, restartLabel, restartAriaLabel, duration, motionBlur, locales, onProgress, className. Include `spring.ts` with `spring()` and `springEasing()`. Expose `--upload-progress-number-size`.
8. Demo (test data): "Upload", "demo.mov", "24 MB", start 0.64.

Use only project tokens. No default Tailwind palette.

## Verification
- Starts at 64%. Each chunk click: 74, 84, 94, 100; digits roll and the bar follows.
- At 100% the button is disabled and reads "Uploaded". Restart goes to 0%.
- Keyboard activation jumps with no animation; focus ring visible.
- Reduced motion: no rolling, bar jumps. 375 px: no overflow, buttons at least 44 px high.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
