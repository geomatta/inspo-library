# Parallax image

React wrapper for [`img-auto-parallax`](https://github.com/antfu/img-auto-parallax) by Anthony Fu: an `<img>` drop-in web component that estimates depth on the GPU and moves the photo's layers with the pointer or device tilt. You pass a normal image; the library does the rest. Source: <https://img-auto-parallax.vercel.app/#breakdown>.

## Install and use

The source docs show four snippets (`index.html`, `App.vue`, `App.tsx`, `main.ts`). This component follows the `App.tsx` one, adapted for Next.js (the web component needs the browser, so it registers inside an effect).

1. Install the library (MIT):
   ```sh
   pnpm add img-auto-parallax@0.3.2
   ```
   The library is days old. If your package manager has a minimum release age, add `img-auto-parallax` and `vgpu` to its exclude list (`minimumReleaseAgeExclude` in `pnpm-workspace.yaml`).
2. Copy `index.tsx` into your project (`'use client'`).
3. Use it like an image:
   ```tsx
   <ParallaxImage
       src="/umbrellas.jpg"
       srcDepth="/umbrellas.depth.png"
       alt="People with umbrellas crossing a street in the rain"
       width={1600}
       height={2134}
       strength={0.105}
       focusDepth={0.87}
       focusBlur={0.4}
       focusBlurOn="hover"
       smoothing={300}
       idle="sway"
   />
   ```
   `src` and `alt` are the only values the effect needs. `width` and `height` reserve the space.

What the wrapper adds: it imports `img-auto-parallax/define` on the client, types the `<img-auto-parallax>` JSX tag, reserves the aspect ratio (no layout shift), and renders a `<noscript><img></noscript>` so no-JS visitors and crawlers get the photo.

## Requirements (from the library)

- HTTPS or `localhost`. Over plain `http://` the element stays a normal image.
- Live depth estimation needs WebGPU. Without it, pass `srcDepth` (a precompiled depth map) and it renders with WebGL (no depth of field).
- iOS asks for motion permission after a tap.

## Props

| Prop | Library attribute | Default | Meaning |
|---|---|---|---|
| `src`, `alt` | `src`, `alt` | required | Photo and its description |
| `width`, `height` | `width`, `height` | required | Intrinsic size (space reservation) |
| `srcDepth` | `src-depth` | none | Precompiled depth map, enables WebGL fallback |
| `strength` | `strength` | 0.05 | Max shift as a fraction of image height, 0 to 0.3 |
| `focusDepth` | `focus-depth` | 0.5 | Plane that stays still, 0 background to 1 foreground |
| `focusBlur`, `focusBlurOn` | `focus-blur`, `focus-blur-on` | off, `always` | Depth of field amount and when it applies |
| `smoothing` | `smoothing` | 150 | Easing time constant in ms |
| `idle` | `idle` | `none` | `sway` moves the photo when nobody interacts |
| `trigger` | `trigger` | `auto` | Gyro on touch, hover elsewhere |

More options (model choice, `view`, callbacks, `setPointer`) are in the library docs.

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/umbrellas.jpg` | https://img-auto-parallax.vercel.app/images/umbrellas.jpg (photo "Umbrellas on a crossing" by Olegs Jonins, https://unsplash.com/photos/Mnqmaq15J5I) | Unsplash License |
| `assets/umbrellas.depth.png` | https://img-auto-parallax.vercel.app/images/umbrellas.depth.png | MIT (source repo); depth map made with an Apache-2.0 model |

Both files are demo test data. Use your own photo.

## Credit

Library: `img-auto-parallax` by Anthony Fu, MIT, <https://github.com/antfu/img-auto-parallax>. Depth model Apache-2.0. Powered by vgpu by Vercel.
