# Profile colour swatches

A colour select whose picker is a grid of 12 swatches (4 columns), plus a dice button that picks a random colour. A preview (profile card, badge, reply bubble) takes the chosen colour and fades to it.

Own implementation (React + CSS + Reactive CSS). Credit: the look and behaviour follow the card "Profile colour" of the pen [<select> with Reactive CSS](https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9) by Pavel Troshkin (@troshkin_pavel). The pen's CSS was used to measure values only; no source code is copied.

## Features
- Real `<select>` and `<option>` elements: accessible, keyboard and forms work.
- Customizable select (`appearance: base-select`): rich closed control and picker, open animation, chevron, check mark.
- Handwritten hint (Gochi Hand) that hides after first use.
- Value change animation, `prefers-reduced-motion` and `forced-colors` support, touch targets of 44px.
- Behaviour (state, events, conditions, live values) is Reactive CSS. Content is typed props. Every visual value is a CSS variable.

## Install and use
1. `pnpm add @reactivecss/core` (0.10.0, MIT).
2. Copy `components/forms/select/_shared/reactive-runtime.tsx` (a client component that calls `start()` once) or inline it.
3. Render `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside the component root. The rules live in a TS string (`reactive.ts`), not in a `.css` file, because Next's CSS pipeline can drop `:on()` and `:when()`. Do not minify them.
4. Pass the data as props. Example:

```tsx
<ProfileColourSelect
  title="Profile colour" subtitle="Shown on your card." selectLabel="Colour"
  rollLabel="Pick a colour for me" hint="or let it choose"
  colours={[{ name: 'Rose', hue: 0 }, { name: 'Teal', hue: 180 }]} defaultHue={180}
  person={{ initials: 'AB', name: 'Alex Brook', handle: '@alex', replies: 12, repliesLabel: 'replies', badge: 'Member', reply: 'Thanks!' }}
/>
```

## Component and test data
Component: the swatch-grid select, the random button, the profile preview that follows the accent, the hint, tokens. Test data (only in `demo.tsx`): colour names and hues, the person (initials, name, handle, reply count and label, badge, reply text), titles.

## Props
```ts
type ProfileColour = { name: string; hue: number };
type ProfileColourPerson = { initials: string; name: string; handle: string; replies: number; repliesLabel: string; badge: string; reply: string };
type ProfileColourProps = {
  title: string; subtitle: string; selectLabel: string; rollLabel: string; hint: string;
  colours: ProfileColour[]; person: ProfileColourPerson;
  defaultHue?: number; onHueChange?: (hue: number) => void; name?: string;
  className?: string; style?: CSSProperties;
};
```

Reactive rules: see `reactive.ts` and `AI.md`. Plain CSS: layout, the swatch grid picker, the accent mix and its fade, keyframes, reduced motion, forced colors. React: the hydration pattern for `<button><selectedcontent>`, the `onHueChange` callback, building the `pick()` list from the colours, and the markup.

The reactive parts need JavaScript. Without it the server HTML is a usable native select.

## Customising
Every value is a `--profile-colour-*` custom property defined on the root with the measured default. Override it through the `style` prop (or a parent rule with higher specificity than `[data-profile-colour]`).

```tsx
<ProfileColourSelect style={{ ['--profile-colour-card-radius' as string]: '8px' }} />
```

| Token | Default |
|---|---|
| `--profile-colour-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--profile-colour-ink` | `oklch(0.24 0.01 260)` |
| `--profile-colour-muted` | `oklch(0.5 0.01 260)` |
| `--profile-colour-card-bg` | `oklch(1 0 0)` |
| `--profile-colour-card-border` | `oklch(0.24 0.01 260 / 0.08)` |
| `--profile-colour-card-radius` | `18px` |
| `--profile-colour-card-padding` | `20px` |
| `--profile-colour-card-shadow` | `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px` |
| `--profile-colour-control-bg` | `oklch(1 0 0)` |
| `--profile-colour-control-line` | `oklch(0.24 0.01 260 / 0.16)` |
| `--profile-colour-control-radius` | `12px` |
| `--profile-colour-control-height` | `42px` |
| `--profile-colour-picker-bg` | `oklch(1 0 0)` |
| `--profile-colour-hover` | `oklch(0.24 0.01 260 / 0.06)` |
| `--profile-colour-ico-bg` | `oklch(0.24 0.01 260 / 0.07)` |
| `--profile-colour-focus` | `oklch(0.55 0.17 255)` |
| `--profile-colour-swatch` | `64% 0.14` |
| `--profile-colour-columns` | `4` |
| `--profile-colour-fade-duration` | `600ms` |
| `--profile-colour-hop-duration` | `320ms` |
| `--profile-colour-roll-duration` | `560ms` |
| `--profile-colour-preview-radius` | `14px` |
| `--profile-colour-hint-ink` | `oklch(0.52 0.01 260)` |
| `--profile-colour-hint-font` | `'Gochi Hand', 'Comic Sans MS', cursive` |
| `--profile-colour-accent` | `oklch(var(--profile-colour-swatch) var(--hue, 180))` |

## Browser support
Browsers without `appearance: base-select` (everything except Chromium 135+) render a plain native select; the rich option content shows as text. Everything else still works. Do not polyfill.

## Assets
| File (relative to the instance folder) | Origin | Licence |
|---|---|---|
| `assets/chevron.svg` | Source CSS data-URI mask (picker chevron), extracted | not stated |
| `assets/dice.svg` | Source card markup (inline svg), extracted | not stated |
| `assets/hint-arrow.svg` | Source card markup (inline svg), extracted | not stated |
| `../_assets/fonts/gochi-hand.woff2` | https://fonts.google.com/specimen/Gochi+Hand | SIL OFL 1.1 |
| `../_assets/fonts/fonts.css` | Local @font-face declarations for the family fonts | SIL OFL 1.1 (fonts) |

Fonts are SIL OFL 1.1 from Google Fonts (local woff2 in `components/forms/select/_assets/fonts/`).

## Credit
Source pen: https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 (author on the page: @troshkin_pavel). Licence of the source: not stated. This component is an own implementation.
