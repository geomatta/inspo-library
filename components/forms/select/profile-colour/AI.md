# Profile colour swatches: AI spec

Exact specification of the instance in `components/forms/select/profile-colour/`. Source look: card of the pen https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9. The card is driven by Reactive CSS rules (see Reactive rules).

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

## Reactive rules (`reactive.ts`)
State belongs to the element that declares it. Descendants read it. Every selector is scoped under `[data-profile-colour]`.

| State or rule | Declared as | Changed by | Used for |
|---|---|---|---|
| `--hue` on the card | `state(attr(data-hue, 180))` | select `bind: --hue`; dice `click`: `set(pick(...hues))` | Accent of preview, badge, reply and swatch ring |
| `--tried` on the card | `state(false)` | select `change` and dice `click`: `set(true)` | `:when(--tried)` hides the hint |
| `--rolls` on the card | `state(0)` | dice `click`: `increment(1)` | `:changed(--rolls)` spins the dice icon |
| hop | - | `:changed(--hue)` | Closed-control animation |

Plain CSS: layout, the swatch grid picker, the accent mix and its fade, keyframes, reduced motion, forced colors. React: the hydration pattern for `<button><selectedcontent>`, the `onHueChange` callback, building the `pick()` list from the colours, and the markup.

```css
@reactivecss/core`).
 * Kept in a TS string on purpose: Next's CSS pipeline can drop `:on()` and `:when()`.
 * Render it as `<style>{buildReactiveCss(hues)}</style>` next to `<ReactiveRuntime />`.
 * Do not minify: an empty rule can be meaningful to the runtime.
 */
export const buildReactiveCss = (hues: number[]) => `
[data-profile-colour] {
    --hue: state(attr(data-hue, 180));
    --tried: state(false);
    --rolls: state(0);
}

[data-profile-colour] [data-part="select"] {
    bind: --hue;
}

[data-profile-colour] [data-part="select"]:on(change) {
    --tried: set(true);
}

[data-profile-colour] [data-part="roll"]:on(click) {
    --hue: set(pick(${hues.join(', ')}));
    --tried: set(true);
    --rolls: increment(1);
}

[data-profile-colour]:changed(--hue) selectedcontent {
    animation: profile-colour-hop var(--profile-colour-hop-duration) cubic-bezier(0.2, 0.7, 0.3, 1) 1;
}

[data-profile-colour]:changed(--rolls) [data-part="roll"] svg {
    animation: profile-colour-roll var(--profile-colour-roll-duration) cubic-bezier(0.3, 1.3, 0.5, 1) 1;
}

[data-profile-colour]:when(--tried) [data-part="hint"] {
    opacity: 0;
    translate: 0 -8px;
}
```

## Anatomy
1. `article[data-profile-colour]` root with `data-hue` (initial hue). The Reactive CSS state `--hue` on the root is the chosen hue.
2. `header[data-part=head]`.
3. `div[data-part=pick]` (relative, flex, gap 8px, margin-bottom 16px): `select[data-part=select]` (flex 1), `button[data-part=roll]`, hint `p[data-part=hint]`.
4. `div[data-part=profile]`: `span[data-part=avatar]`, `div[data-part=who]` (`b` plus `span`), `span[data-part=badge]`, `p[data-part=reply]`.
Option content: `span[data-part=ico][data-dot]` (colour dot, inline `--dot-hue`) and `span[data-part=txt]` (name).

## Measured values
### Card
- Root element `<article data-profile-colour>`: padding 20px, border 1px `oklch(0.24 0.01 260 / 0.08)`, radius 18px, background white, shadow `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px`.
- Text: `system-ui, -apple-system, 'Segoe UI', sans-serif`, 15px / 1.5, weight 400, ink `oklch(0.24 0.01 260)`, antialiased.
- Title `h2`: 17px, weight 650, letter-spacing -0.01em, margin 0. Sub line: 13px, `oklch(0.5 0.01 260)`, margin 2px 0 0.
- Header: flex, space-between, gap 12px, margin-bottom 16px.

### Select (customizable select, `appearance: base-select`)
- Closed control: inline-flex, gap 10px, min-height 42px (44px on `pointer: coarse`), padding 5px 12px 5px 7px, border 1px `oklch(0.24 0.01 260 / 0.16)`, radius 12px, white background, shadow `oklch(0 0 0 / 0.06) 0 1px 2px`, line-height 1.25, cursor pointer.
- Transitions: border-color 150ms, box-shadow 150ms, background-color 250ms, color 250ms.
- Hover: border colour mixed 25% towards currentcolor (oklch). Focus-visible: outline 2px `oklch(0.55 0.17 255)`, offset 2px. Open: ring `0 0 0 4px` of the focus colour at 18%.
- `<button>` inside the select is `display: contents`. `<selectedcontent>` is inline-flex, gap 9px, align center.
- Chevron (`::picker-icon`): 10x6px, `assets/chevron.svg` as a mask on `currentcolor`, opacity 0.5, margin-inline-start auto; rotates 180deg when open, 300ms `cubic-bezier(0.3, 1.5, 0.5, 1)`.
- Picker (`::picker(select)`): margin-block 6px, padding 5px, border 1px `oklch(0.24 0.01 260 / 0.1)`, radius 15px (control radius + 3), shadow `oklch(0.2 0.02 260 / 0.18) 0 14px 36px, oklch(0.2 0.02 260 / 0.08) 0 2px 6px`.
- Picker motion: closed = opacity 0, translate 0 -6px, scale 0.96, origin 50% 0. Open = 1, 0, 1. Transitions: opacity 160ms; translate and scale 260ms `cubic-bezier(0.2, 1.2, 0.4, 1)`; `display` and `overlay` 260ms allow-discrete. `@starting-style` repeats the closed values.
- Options: flex, gap 10px, min-height 40px, padding 6px 30px 6px 7px, radius 9px (control radius - 3), hover and focus background `oklch(0.24 0.01 260 / 0.06)`, background transition 120ms. Checked: weight 600. `::checkmark`: absolute, inset-inline-end 10px, focus colour, weight 700.
- Option entrance when the picker opens: 280ms `cubic-bezier(0.2, 0.9, 0.3, 1)`, `backwards`, from opacity 0 and translate 0 -4px, delay 24ms x option index (index set inline as `--i`, first option 0).
- Round badge `[data-part='ico']`: 28px circle, font `600 13px / 1 system-ui`. `desc` line: 12px, weight 400, opacity 0.6.
- Change feedback ("hop"): when the value changes the chosen content (`selectedcontent`) animates opacity 0.2 -> 1 and translate `0 7px` -> `0 0`, 320ms `cubic-bezier(0.2, 0.7, 0.3, 1)` (a Reactive CSS `:changed()` rule starts the keyframes; no animation under reduced motion).

### Handwritten hint
- Font `'Gochi Hand', 'Comic Sans MS', cursive` (local woff2), `clamp(21px, 3.2vmin, 26px) / 1`, colour `oklch(0.52 0.01 260)`, no wrap, `pointer-events: none`, `aria-hidden`.
- Arrow: `assets/hint-arrow.svg` path drawn inline (`viewBox 0 0 50 100`, stroke currentcolor 2.2px, round caps and joins, non-scaling stroke). Bobs 2.4s ease-in-out infinite via `translate` to `--bob`.
- Hides with opacity 0 and a small translate over 500ms after the first change.

### Profile colour specifics
- Swatch colour = `oklch(64% 0.14 <hue>)`, hue = (index) x 30deg for the 12 colours: Rose 0, Coral 30, Orange 60, Gold 90, Lime 120, Green 150, Teal 180 (default), Lagoon 210, Sky 240, Indigo 270, Violet 300, Orchid 330.
- Dot: 24px circle with an inset 1px `oklch(0 0 0 / 0.08)` ring. In the picker the checked dot gets `0 0 0 2px <picker background>, 0 0 0 4px <swatch colour>` (not in the closed control).
- Picker is a grid: `inline-size: max(anchor width, columns x 64px + 12px)`; options `float: left`, width 100% / 4, flex column, centred, gap 5px, padding 8px 6px, font-size 12px, border 1.5px transparent, min-width 64px. Checked option background = hover colour, no checkmark.
- Dice button: 42px wide (44px on touch), stretches to the select height, border 1px `oklch(0.24 0.01 260 / 0.16)`, radius 12px, white; hover border `oklch(0.24 0.01 260 / 0.32)`, 150ms; focus-visible outline 2px focus colour, offset 2px. Icon `assets/dice.svg`, 22px, stroke 1.6, five pips.
- Dice roll: svg 560ms `cubic-bezier(0.3, 1.3, 0.5, 1)`: rotate 0 -> 200deg (scale 0.85) at 40% -> 360deg.
- Accent = `oklch(64% 0.14 hue)` registered as a `<color>` property `--profile-colour-accent`, `transition 600ms`, so everything below fades.
- Profile: grid `auto 1fr auto`, gap 4px 12px, padding 14px, radius 14px, background `color-mix(in srgb, accent 10%, oklch(99% 0 0))`.
- Avatar: 44px circle, accent background, white, 15px, weight 650. Who: grid, line-height 1.3, name bold, line 2 13px muted "@rowan · 312 replies".
- Badge: padding 3px 9px, pill, 12px, weight 650, background `color-mix(in srgb, accent 18%, white)`, text `color-mix(in srgb, accent, black 35%)`.
- Reply: spans all columns, justify-self start, margin-top 10px, padding 8px 13px, radius `4px 16px 16px`, 14px, background `color-mix(in srgb, accent 22%, white)`.
- Hint "or let it choose": in `pick`, `inset: auto 8px calc(100% + 20px) auto`, tilt 3deg, bob `0 4px`; arrow `inset: calc(100% + 1px) 8px auto auto`, height 19px, rotate 160deg. After the first change or roll: opacity 0, translate `0 -8px`.
- Test data (demo.tsx only): Copy: "Profile colour", "On your card, your replies and your badge.", "Rowan Hale", "@rowan · 312 replies", "Maintainer", "Merged, thanks. I moved the colour into the theme file."

## Behaviour
- Select change: `bind: --hue` copies the option value (the hue) into the card state. The closed control plays the hop, the accent fades 600ms, the preview recolours, the hint hides (`--tried`).
- Dice: a `click` rule sets `--hue` to `pick(<every hue>)` (it can pick the current colour), counts `--rolls` (spin animation), and hides the hint. `bind: --hue` moves the select. It is a real button, so the keyboard works.
- The option value is the hue, so `FormData` gets the hue number.

## States
| State | Look |
|---|---|
| Rest | White control, shadow `0 1px 2px`. |
| Hover | Border mixes 25% towards the text colour. |
| Focus-visible | 2px focus outline, offset 2px. |
| Open | 4px ring (focus colour 18%), chevron up, picker animates in, options stagger. |
| Option hover/focus | Hover background. |
| Option checked | Weight 600, check mark (grid variant: tinted row). |
| Unsupported browser | Plain native select, same options. |

## Accessibility contract
- Real `<select>` with real `<option>` elements: label (`aria-label`), keyboard (arrows, Home/End, type-ahead, Enter, Space, Escape), forms (`name`, `value`, `FormData`) and screen readers work as with any native select.
- Card is an `<article>` labelled by its `<h2>`. Decorative badges, dots and hints are `aria-hidden`; the real text stays in the option content.
- Focus is always visible (2px outline, offset 2px, 3:1 against the card). Hover is never the only way to reach anything.
- `prefers-reduced-motion: reduce`: no picker, chevron, option, hint or colour transitions, and no hop animation.
- `forced-colors: active`: system colours for card border, control, picker and the checked row; swatches keep their colour (`forced-color-adjust: none`).
- Tap targets: control min-height 44px on touch devices; options are 40px tall inside a picker that the browser lays out for touch.

## Mobile and touch
- Control min-height 44px on `(pointer: coarse)`. No hover-only behaviour. The picker is the browser's own popover (light dismiss, Escape).
- Width follows the container (the demo uses 444px, the original card width); it works at 375px.

## SEO, GEO, optimization
- Dependencies: React and `@reactivecss/core@0.10.0`. One small client island; CSS file scoped by `[data-profile-colour]`.
- No per-frame JS. All motion is CSS (`transform`-like properties: `translate`, `scale`, `rotate`, `opacity`) or a Reactive CSS rule that starts a keyframe animation on change.
- Hydration: the browser fills `<selectedcontent>` before React hydrates, so the `<button><selectedcontent/></button>` pair renders after hydration only (`useSyncExternalStore`). Server HTML and non-Chromium browsers get a plain native select with the same options.
- SEO: semantic `article`, `h2`, `ul`/`li` and real text in the DOM (also in non-selected options). No layout shift: the card has fixed paddings and the clock/price slots keep their size.
- GEO: plain factual text, one `h2` per card, stable option values. No JSON-LD hook (no schema.org type fits).

## Edge cases
- Fewer or more than 12 colours: set `--profile-colour-columns` to match the layout; the grid wraps by float.
- Narrow screens: the picker is at least `columns x 64px + 12px` wide (268px for 4 columns); on 375px it stays inside the card.
- The hue is the option value and the identity: keep hues unique.

## Do not change
- Keep real `<option>` elements inside the `<select>` (the picker content is those options).
- Render `<button><selectedcontent/></button>` after hydration only.
- Write `select:open::picker(select)`, not `::picker(select):popover-open` (Next's CSS parser rejects it). Keep base-select rules inside `@supports (appearance: base-select)`.
- Style custom parts through `data-part` / `data-*` attributes, not invented class names.

## Tokens
Defined on `[data-profile-colour]` (the CSS file is the source of truth):
- `--profile-colour-font`: `system-ui, -apple-system, 'Segoe UI', sans-serif`
- `--profile-colour-ink`: `oklch(0.24 0.01 260)`
- `--profile-colour-muted`: `oklch(0.5 0.01 260)`
- `--profile-colour-card-bg`: `oklch(1 0 0)`
- `--profile-colour-card-border`: `oklch(0.24 0.01 260 / 0.08)`
- `--profile-colour-card-radius`: `18px`
- `--profile-colour-card-padding`: `20px`
- `--profile-colour-card-shadow`: `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px`
- `--profile-colour-control-bg`: `oklch(1 0 0)`
- `--profile-colour-control-line`: `oklch(0.24 0.01 260 / 0.16)`
- `--profile-colour-control-radius`: `12px`
- `--profile-colour-control-height`: `42px`
- `--profile-colour-picker-bg`: `oklch(1 0 0)`
- `--profile-colour-hover`: `oklch(0.24 0.01 260 / 0.06)`
- `--profile-colour-ico-bg`: `oklch(0.24 0.01 260 / 0.07)`
- `--profile-colour-focus`: `oklch(0.55 0.17 255)`
- `--profile-colour-swatch`: `64% 0.14`
- `--profile-colour-columns`: `4`
- `--profile-colour-fade-duration`: `600ms`
- `--profile-colour-hop-duration`: `320ms`
- `--profile-colour-roll-duration`: `560ms`
- `--profile-colour-preview-radius`: `14px`
- `--profile-colour-hint-ink`: `oklch(0.52 0.01 260)`
- `--profile-colour-hint-font`: `'Gochi Hand', 'Comic Sans MS', cursive`
- `--profile-colour-accent`: `oklch(var(--profile-colour-swatch) var(--hue, 180))`

## Adding extra-functionality variations (documented, not built)
- Custom colour: add a last option that opens `<input type="color">` and writes the hue.
- Persist: save the value to the profile API in `onValueChange` and pass it back as `value`.
- More preview parts: add elements that read `var(--profile-colour-accent)`.
- Label colours with contrast text: compute a readable text colour from lightness when swatches are not all at 64% lightness.
