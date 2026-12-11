# Prompt: Shop price card (Rolling Number "Shop" example)

Build a `ShopPrice` React card (`'use client'`). It does not import the rolling library; the demo adds a rolling revenue number in the slot using `@kitlangton/rolling-number@0.4.1` (MIT).

1. Props: `heading`, `name`, `detail`, `buyLabel`, `buyAriaLabel?`, `art?` (ReactNode), `onBuy?(pointer: boolean)`, `children?` (slot), `className?`.
2. Markup: `article` (flex column, gap 12 px, padding 20 px, min-height 15rem, max width `var(--shop-price-width, 28rem)`, surface-raised, border, radius-panel). `h2` heading (text-xs, muted). Row (gap 16 px, centered): art box 98 x 98 px, `aria-hidden`, radius-card, surface-sunken, muted colour; then a column (gap 8 px, align start) with `strong` name (text-sm, medium), `span` detail (text-xs, muted), and a button.
3. Button: type button, min 44 px tall and wide, padding 0 16 px, radius-control, surface-sunken background, text-xs medium, hover/active use border colour, visible focus outline in accent, no transition under reduced motion. `onClick` calls `onBuy(event.detail > 0)` (false for keyboard).
4. Slot: `children` in a `mt-auto` div at the bottom.
5. Demo (test data): heading "Shop", name "Studio tee", detail "Washed black · $125", button "Buy" with aria-label "Buy Studio tee", a 72 px line-drawn shirt SVG (viewBox 0 0 120 120, stroke currentColor 1.5, round caps and joins; paths `M45 18 27 23 10 43 28 59 37 50v53h46V50l9 9 18-16-17-20-18-5c-1 16-29 16-30 0Z`, `M48 18c2 10 22 10 24 0`, `M37 50l-3-19m49 19 3-19` at opacity .5). Slot: a row "Revenue" (text-xs muted) and `<RollingNumber value format={{style:'currency',currency:'USD',maximumFractionDigits:0}} animated />` at 32 px, weight 500, tracking -0.055em, tabular numbers. Start 8240; each Buy adds 125 and passes `animated: pointer`.
6. Tokens only from the theme; no default Tailwind palette classes.

## Verification
- Click Buy: total rolls up by 125. Press Enter on Buy: total changes without roll.
- Tab focus ring visible. Button is at least 44 px.
- 375 px: card fits. No console errors.
