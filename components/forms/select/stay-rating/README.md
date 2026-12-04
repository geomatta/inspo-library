# Stay rating

A review card ("How was your stay?") whose rating field is a real `<select>`. Closed, it shows five outline stars and the chosen word. Open, a dark pill shows five stars: hover lights the star under the pointer and every star before it, and a small word ("Poor" to "Loved it") appears under it. The guest bars below follow the rating.

Source: "select with Reactive CSS" by Pavel Troshkin (@troshkin_pavel), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9. Own implementation: the look is measured from the source, the code is new. The behaviour uses the Reactive CSS library (MIT).

## Features

- Real `<select>` with six real `<option>`s (empty choice plus 1 to 5).
- Customizable select (`appearance: base-select`): star row in the trigger, dark star picker, stars spin in one after another.
- Pure CSS hover and checked logic with `:has()`.
- The chosen rating adds one review to its bar (amber) and changes the count text to "129 reviews, yours included".
- Uncontrolled, with an optional change callback. Reduced motion and forced colors handled.

## Install and use

Pips, bars and the count follow the rating through Reactive CSS (`@reactivecss/core` 0.10.0, MIT), not React state.

1. `pnpm add @reactivecss/core`
2. Copy `components/forms/select/_shared/reactive-runtime.tsx` (or inline it). It starts the runtime once: `import('@reactivecss/core').then((m) => m.start())` in an effect.
3. The component renders `<ReactiveRuntime />` and a `<style>` with the rules from `reactive.ts`. Do not move those rules into a `.css` import: the CSS pipeline of Next.js may drop `:on()` and `:when()`. Do not minify them either.

```tsx
import { StayRating } from '@/components/forms/select/stay-rating';

<StayRating
    title="How was your stay?"
    subtitle="Harbour Rooms, 3 nights"
    label="Your rating"
    words={['Poor', 'Fair', 'Good', 'Great', 'Loved it']}
    emptyLabel="Tap to rate"
    distribution={[2, 5, 12, 38, 71]}
    reviewCount={128}
    guestsLabel="Other guests"
    countLabel={(total, yours) => (yours ? `${total} reviews, yours included` : `${total} reviews`)}
    barLabel={(count) => `${count} reviews`}
    name="rating"
    onValueChange={(stars) => console.log(stars)}
/>
```

## Component and test data

- Component: the card, the star picker, the lit pips, the guest bars (+1 and amber for the chosen row), the count line logic.
- Test data (only in `demo.tsx`): "How was your stay?", "Harbour Rooms, 3 nights", the five words, "Tap to rate", the distribution `[2, 5, 12, 38, 71]`, 128 reviews and the sentences. `index.tsx` has no demo content.

## Props

All data props are required except the ones marked optional.

| Prop | Type | What |
|---|---|---|
| `title`, `subtitle` | `string` | card heading |
| `label` | `string` | accessible name of the select |
| `words` | 5 strings | words for 1 to 5 stars |
| `emptyLabel` | `string` | text of the empty choice |
| `distribution` | 5 numbers | guests that gave 1 to 5 stars |
| `reviewCount` | `number` | reviews by other guests |
| `guestsLabel` | `string` | name of the bars list |
| `countLabel` | `(total: number, yours: boolean) => string` | count line; `total` includes the visitor when `yours` |
| `barLabel` | `(count: number) => string` | screen reader text of a bar row |
| `defaultValue` | `number`, optional | `0` to `5`, 0 = not rated (default 0) |
| `name`, `id` | `string`, optional | passed to the select |
| `onValueChange` | `(value: number) => void`, optional | |
| `className`, `style` | optional | on the card |

The select is uncontrolled. There is no `value` prop.

## Customising

Set the variables on the card or any ancestor. Each one defaults to the measured source value.

| Token | Default | What |
|---|---|---|
| `--stay-rating-bg` | `oklch(0.96 0.03 80)` | card background |
| `--stay-rating-ink` | `oklch(0.26 0.04 60)` | text |
| `--stay-rating-amber` | `oklch(80% 0.16 75)` | lit stars, own bar, focus outline |
| `--stay-rating-radius` | `20px` | card radius |
| `--stay-rating-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` | font stack |
| `--stay-rating-field-bg` | `oklch(1 0 0)` | trigger background |
| `--stay-rating-field-border` | `oklch(0.26 0.04 60 / 0.14)` | trigger border |
| `--stay-rating-field-radius` | `16px` | trigger radius |
| `--stay-rating-star-off` | `oklch(0.88 0.03 75)` | unlit star in the trigger |
| `--stay-rating-bar` | `oklch(0.26 0.04 60 / 0.2)` | guest bar |
| `--stay-rating-picker-bg` | `oklch(0.24 0.03 60)` | picker background |
| `--stay-rating-picker-ink` | `oklch(0.92 0.02 75)` | picker text |
| `--stay-rating-picker-radius` | `22px` | picker radius |
| `--stay-rating-picker-shadow` | `oklch(0.15 0.04 60 / 0.35) 0 16px 36px` | picker shadow |
| `--stay-rating-star-dim` | `oklch(0.4 0.03 60)` | unlit star in the picker |
| `--stay-rating-ease` | `cubic-bezier(0.2, 0.7, 0.3, 1)` | bar width curve |
| `--stay-rating-pop-ease` | `cubic-bezier(0.3, 1.6, 0.5, 1)` | star scale and spin-in curve |

## Browser support

`appearance: base-select`, `::picker(select)`, `<selectedcontent>` and `sibling-index()` are Chromium (Chrome and Edge 135+, sibling-index 138+). Other browsers get a styled native select listing "Tap to rate, Poor, Fair, Good, Great, Loved it"; the card and bars are identical.

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/star.svg` | drawn in the source pen (inline SVG and data-URI mask), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 | not stated |

No fonts: the card uses the system UI font.

## Credit

Design and idea: Pavel Troshkin (@troshkin_pavel), "select with Reactive CSS" on CodePen. The code here is an own React implementation.
