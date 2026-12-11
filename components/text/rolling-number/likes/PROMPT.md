# Prompt: Likes with a rolling count (React, Tailwind)

Build a `Likes` card with the real library `@kitlangton/rolling-number@0.4.1` (MIT). Do not re-create the rolling digits. Import `RollingNumber` from `@kitlangton/rolling-number/react` and `@kitlangton/rolling-number/styles.css`.

## Layout
Card (`article`, `p-5`, min height 15rem, rounded panel, sunken surface, 1px border): `h2` title (small, muted) at the top; centered column with a 56 px round heart button, 6 px gap, then the count (font size 2.25rem, weight 500, letter spacing -0.055em, tabular numbers); at the bottom a centered small muted hint with `role="status"`.

## Behaviour
- Button: `touch-action: none`, `user-select: none`, inline heart SVG (`viewBox 0 0 24 24`, path `M12 20.5s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.5 2.5c0 5.4-7.5 10-7.5 10Z`, filled with currentColor, 24 px).
- Tap: +1, heart springs from scale 0.72 to 1 over `duration` (500 ms), easing = the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing.
- Hold 900 ms: while holding, animate the heart over 900 ms through 31 keyframes: translateX +-i/8 px, rotate +-i/12 deg, scale 1+i/100, blur i/45 px (alternating sign). Hint says "Charging...". At 900 ms: hint "Release for a SUPER LIKE", heart color switches to the ready color (default danger token), heart jitters (alternate, 65 ms, translate +-3px, rotate +-3deg, scale 1.3, blur .65px).
- Release after 900 ms inside the button: add a random integer from 200 to 500, heart springs from scale 1.4, hint "SUPER LIKE +N".
- Release outside, pointer cancel, lost capture, blur, Escape, tab hidden: cancel, no like.
- Keyboard: Space held works as a hold (no motion), Enter or click adds 1.
- Use pointer capture. Number `animated` is false for reduced motion and for keyboard-driven changes.

## Props
`title`, `initialValue`, `labels` (like, idle, charging, ready, superLike(n)), `chargeMs`, `superRange`, `duration`, `motionBlur`, `locales`, `onLike`, `className`. All copy and numbers come from the demo, not the component.

## Tokens
Use only theme tokens. Own variables `--likes-ready-color`, `--likes-number-size`.

## Verification
- Tap adds 1 and the digits roll. Hold past 900 ms then release adds 200 to 500.
- Hold then drag off the button and release: no change.
- Keyboard: Tab focuses with a visible ring, Space hold and release works, Escape cancels.
- Reduced motion: no shake, no roll, counts still update.
- 375 px: button at least 44 px, no overflow. Screen reader reads the count once.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
