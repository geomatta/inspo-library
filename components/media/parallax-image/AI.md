# Parallax image: AI spec

## What this is
A wrapper, not a re-implementation. The effect comes from the npm package `img-auto-parallax@0.3.2` (web component `<img-auto-parallax>`). Do not rebuild the effect with layers or canvas.

## Anatomy
- `index.tsx` (`'use client'`): `ParallaxImage` renders `<img-auto-parallax>` with a `<noscript><img></noscript>` child.
- Registration: `useEffect(() => { void import('img-auto-parallax/define'); }, [])`. Never import it at module top level in a server component (needs `customElements`).
- Typing: module augmentation of `react` `JSX.IntrinsicElements` for the tag, with the library's attributes (kebab-case: `src-depth`, `focus-depth`, `focus-blur`, `focus-blur-on`).
- Space: inline style `display:block; width:100%; height:auto; max-width:<width>px; aspect-ratio:<width>/<height>`. `height:auto` is required: the `height` attribute would otherwise set the box height.

## Test data vs component
Component: the wrapper and its props. Test data: `assets/umbrellas.*`, the alt text and the prop values in `demo.tsx`.

## States
The element reflects `data-state`: `static`, `loading`, `ready`, `unsupported`, `error`. `unsupported` and `error` show the plain image.

## Behaviour owned by the library
Pointer parallax, gyro, scroll fallback, depth of field, idle sway, reduced motion. Do not duplicate these.

## Accessibility and SEO
`alt` is passed through. `<noscript>` image for no-JS and crawlers. Width and height reserve space. Motion respects `prefers-reduced-motion` in the library.

## Mobile
Touch devices use gyro (iOS asks permission after a tap), falling back to scroll position.

## Tokens
`color-foreground`, `color-muted`, `text-sm` (demo text only). The component itself has no visual tokens: size comes from the container.

## Optimization
The library and its model load only on the client, after hydration, via a dynamic import. The model downloads when the image is in view.

## Variations (document only)
- Lock-screen style or layer slicing: use the library's `view`, `layer` and `cutoff` options.
- Own depth map for every image: add `srcDepth` and `renderer="webgl"`.
- Manual control: `trigger="manual"` and `element.setPointer(x, y)`.

## What not to change
Keep the dynamic import in an effect and `height:auto` in the style.
