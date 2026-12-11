# Prompt: Audience counter with a "Go viral" button (React, Tailwind)

Build an `Audience` card with the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling digits. Import `RollingNumber` from `@kitlangton/rolling-number/react` and `@kitlangton/rolling-number/styles.css`.

## Layout (top to bottom, gap 12 px, padding 20 px, min height 13rem, rounded panel, sunken surface, 1px border)
1. `h2` title, small, muted.
2. Small muted label ("Followers") above a `RollingNumber` (36 px, weight 500, letter spacing -0.055em, tabular numbers).
3. Bar chart SVG: `viewBox 0 0 240 80`, `preserveAspectRatio="none"`, full width, height 46 px, `aria-hidden`, muted colour. Baseline `M0 76h240` at 35% opacity. Seven rects, heights 20, 32, 25, 46, 38, 60, 72, x = 7 + i x 33, width 18, rx 2, last at full opacity and others 30%. Each rect `transform-box: fill-box; transform-origin: center bottom; transform: scaleY(.45)` inactive, `scaleY(1)` active, transition `duration` (500 ms) with easing = the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing (`--audience-ease`, from `spring.ts`), rects 3 to 8 delayed 20 ms apart.
4. Button at the bottom, 44 px high, bordered raised surface, small text.

## Behaviour
Button toggles the number between 23 and 5,823,823 (props). Text is "Go viral" at 23 and "Reset audience" at the viral value. Bars are active when the value is above 23. Pointer click animates; keyboard activation (`event.detail === 0`) jumps without animation. Reduced motion disables the roll and the bar transitions. Props: `title`, `label`, `baseValue`, `viralValue`, `viralLabel`, `resetLabel`, `duration`, `motionBlur`, `locales`, `onChange`, `className`. Test data lives in the demo.

## Tokens
Only theme tokens. Own variables `--audience-number-size`, `--audience-duration`, `--audience-ease`, `--audience-graphic-color`.

## Verification
- Click: digits grow from 2 to 7 places and roll; bars rise; button text changes. Click again: back to 23.
- Keyboard Enter or Space: jumps with no roll. Focus ring visible.
- Reduced motion: no animation. Screen reader reads the number once.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
