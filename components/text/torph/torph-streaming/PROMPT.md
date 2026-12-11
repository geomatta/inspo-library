# Prompt: streaming text with a mask morph

Build `Streaming` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `TextMorph` from `torph/react` and `mask` from `torph/plugins/mask`. Keep `const PLUGINS = [mask()]` at module level.
2. Window: flex, items aligned to the bottom, width 100%, max width 14 rem, height 10 rem, text 15 px, weight 500, line height 1.6, left aligned. Mask: `linear-gradient(to bottom, transparent, #000 3rem)` (with the `-webkit-` prefix), written in a `streaming.css` file selected by `data-part="torph-streaming-window"`.
3. Inside: `<TextMorph plugins={PLUGINS}>{wrap(words.slice(0, count).join(' '), 28)}</TextMorph>`. `wrap` splits on spaces and inserts `\n` before a word that would pass 28 characters (the morph root is `white-space: nowrap`).
4. Timing: `count` starts at 1. A `setTimeout` per change: 110 ms per word; when `count` reaches the word count, wait 2400 ms and reset to 1. Reduced motion: show every word, no timer.
5. Below the window a pause button (44 px minimum, small muted text, `aria-pressed`) that stops and resumes the timer. Hide it under reduced motion.
6. Props: `text`, `wordMs`, `holdMs`, `maxChars`, `pauseLabel`, `playLabel`, `className`. Expose `--torph-streaming-width`, `--torph-streaming-height`, `--torph-streaming-fade`, `--torph-streaming-size`.
7. Demo (test data): the Canberra passage ("The capital of Australia is Canberra, ... the National Gallery."), labels "Pause" and "Play", in a neutral container (raised surface, border, panel radius).

Use only project tokens. No default Tailwind palette.

## Verification
- Words appear one by one at the bottom, older lines fade out at the top of the window.
- After the full passage a 2.4 second hold, then it restarts. Pause stops it, Play resumes.
- Keyboard Tab and Enter on the pause button, focus ring visible.
- Reduced motion: full passage, no button. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
