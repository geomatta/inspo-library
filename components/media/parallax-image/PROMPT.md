# Prompt: Parallax image (img-auto-parallax in React/Next.js)

Build a `ParallaxImage` React component that turns a normal photo into a depth parallax image, using the real library, not your own re-implementation.

1. Install `img-auto-parallax@0.3.2` (MIT). If the package manager has a minimum release age, exclude `img-auto-parallax` and `vgpu`.
2. Create `ParallaxImage` (`'use client'`). In `useEffect`, call `import('img-auto-parallax/define')` once (the web component needs the browser).
3. Render `<img-auto-parallax src alt width height ...>` and add a JSX type for the tag (augment `react` `JSX.IntrinsicElements`; attributes are kebab-case).
4. Style the element `display:block; width:100%; height:auto; max-width:<width>px; aspect-ratio:<width>/<height>` so there is no layout shift. `height:auto` is needed.
5. Add `<noscript><img src alt width height></noscript>` inside it for no-JS and crawlers.
6. Props: `src`, `alt`, `width`, `height`, `srcDepth` (`src-depth`), `strength`, `focusDepth` (`focus-depth`), `focusBlur` (`focus-blur`), `focusBlurOn` (`always` or `hover`), `smoothing`, `idle` (`none` or `sway`), `trigger`.
7. Demo (test data): the photo `components/media/parallax-image/assets/umbrellas.jpg` (1600 x 2134, Unsplash License) and depth map `assets/umbrellas.depth.png`, with `strength=0.105 focusDepth=0.87 focusBlur=0.4 focusBlurOn=hover smoothing=300 idle=sway`. Show the element's `data-state` below it.

## Verification
- Page on HTTPS or localhost: `data-state` becomes `ready` (WebGPU) and the photo moves with the pointer.
- Throttle or disable WebGPU: the photo still shows; with `srcDepth` it renders with WebGL.
- No console errors, no layout shift (box height equals width x height ratio).
- 375 px: touch tilt or scroll drives the effect. Reduced motion: the image stays still.
- View source or disable JS: the `<noscript>` image is present.
