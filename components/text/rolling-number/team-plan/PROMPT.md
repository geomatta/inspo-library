# Prompt: Team plan card with rolling numbers (React, Tailwind)

Build a `TeamPlan` card with the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling digits. Import `RollingNumber` from `@kitlangton/rolling-number/react` and `@kitlangton/rolling-number/styles.css`.

## Layout (top to bottom, gap 12 px, padding 20 px, min height 15rem, rounded panel, sunken surface, 1px border)
1. `h2` title, small, muted.
2. Avatar stack, `aria-hidden`: 5 round avatars of 34 px, overlapping by 9 px (`margin-right: -9px`), 2 px ring in the card colour, line-drawing person icon (circle r 4.5 at 16,12; path `M7 28a9 9 0 0 1 18 0`), alternating backgrounds. After them "+" and a `RollingNumber` of max(0, seats - 5), muted small text, 20 px left padding. Avatars with index >= seats collapse (width 0, margin 0, scale .4, opacity 0); "+N" hides (opacity 0, translateX(-6px)) when seats <= 5. Transitions use the duration (500 ms) and easing = the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing (`--team-plan-ease`); off when not animated or reduced motion.
3. Price row: `RollingNumber` of seats x 12 in USD, 0 fraction digits, 36 px, weight 500, letter spacing -0.055em, tabular numbers; then small muted "/ month", baseline aligned, gap 12 px. When the price width changes, the suffix glides (a `Track` plays `spring(offset + oldWidth - newWidth, 0, velocity, duration)` as translateX; ResizeObserver on the price box; helpers `spring`, `springEasing`, `Track` in `spring.ts`).
4. Seat row pushed to the bottom: label "Seats" with an `output` holding a `RollingNumber` of the seat count, and a native range input 1 to 24 (accent colour, 44 px high, width min(15rem, 70%)), label and slider spaced apart.

## Behaviour
Slider change animates only while a pointer is down; keyboard changes jump (`animated=false`). Reduced motion disables all animation. Props: `title`, `priceSuffix`, `seatsLabel`, `pricePerSeat`, `currency`, `initialSeats`, `min`, `max`, `maxAvatars`, `duration`, `motionBlur`, `locales`, `onSeatsChange`, `className`. Test data (copy, numbers) lives in the demo, not the component.

## Tokens
Only theme tokens. Own variables `--team-plan-number-size`, `--team-plan-duration`, `--team-plan-ease`, `--team-plan-avatar-ring`.

## Verification
- Drag the slider: price, seats and "+N" roll, avatars grow and shrink, suffix glides.
- Arrow keys: values change without animation.
- 8 seats shows $96 and "+3". 24 seats shows $288 and "+19". 1 seat shows $12 and no "+N".
- Reduced motion: nothing animates. Focus ring visible. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
