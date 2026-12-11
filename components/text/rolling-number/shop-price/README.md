# Shop price card

A small shop card: product art, name, "Washed black · $125", and a Buy button, with a slot below for a live number (the demo puts a rolling revenue total there). Built from the "Shop" example of the Rolling Number demo. Rolling Number is by Kit Langton (MIT): <https://github.com/kitlangton/rolling-number>. Demo and source: <https://rolling.kitlangton.dev/>.

## Install and use

1. Install the library (MIT):
   ```sh
   pnpm add @kitlangton/rolling-number@0.4.1
   ```
2. Copy the folder files you need. `index.tsx` imports `@kitlangton/rolling-number/styles.css`: keep that import (once per app is enough).

The component itself does not import the library. Only the demo (the revenue number in the slot) does.

```tsx
<ShopPrice
  heading="Shop"
  name="Studio tee"
  detail="Washed black · $125"
  buyLabel="Buy"
  buyAriaLabel="Buy Studio tee"
  art={<ShirtGraphic />}
  onBuy={(pointer) => addSale(pointer)}
>
  {/* optional: label + <RollingNumber ... /> */}
</ShopPrice>
```

`index.tsx` is layout, style and behaviour. `demo.tsx` holds the test data: names, price, shirt drawing, starting total.

## Props

| Prop | Meaning |
|---|---|
| `heading`, `name`, `detail` | Card heading, product name, second line with price |
| `buyLabel`, `buyAriaLabel` | Visible and accessible button name |
| `art` | Decorative drawing or photo (aria-hidden) |
| `onBuy(pointer)` | Click handler. `pointer` is false for keyboard |
| `children` | Slot below the product |

CSS variable: `--shop-price-width` (default 28rem).

## Notes

- Buy button is 44 px tall (source 32 px) for the tap target rule.
- Source art is an inline line-drawn SVG shirt, drawn by the source author; its licence is not stated. The demo uses a copy of that drawing, to replace before reuse in a product.
