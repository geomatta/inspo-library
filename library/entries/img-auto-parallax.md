# img-auto-parallax

- URL: https://img-auto-parallax.vercel.app/#breakdown
- Added: 2026-12-03
- Kind: library, demo
- Field: tech, design
- Purpose: usable, buildable
- Topic: motion, interaction, mobile, performance
- Tech tags: WebGPU, WebGL, depth-map, web-component, shader
- License: MIT (repo https://github.com/antfu/img-auto-parallax). The bundled depth model is Apache-2.0. Powered by vgpu by Vercel.

## What it is

An `<img>` drop-in web component, `<img-auto-parallax src="..." alt="...">`, that adds depth and parallax to a photo on the device. It reacts to pointer movement and, on touch devices, to device tilt or scroll. The site is a playground and documentation, with a layer breakdown, a lock-screen example and a layer-slicing demo.

## Why it is good

- Zero setup for the author: one element, no depth map to prepare.
- It degrades in steps and always ends in a plain `<img>`, so nothing breaks without WebGPU or HTTPS.
- It uses all the sensors a phone gives it: pointer, gyro (with a permission prompt) and scroll as a fallback, respecting reduced motion.

## Technique

Four layers, each falling back to the one before:

1. **image**: a plain `<img>` shows first and stays if rendering is unavailable.
2. **depth map**: a depth model runs on the GPU and estimates how close each pixel is. The texture stays on the GPU.
3. **parallax**: a shader steps through depth layers from near to far (`strength`, `focus-depth`), so the foreground shifts over the background.
4. **focus**: optional depth of field (`focus-blur`) keeps what is under the pointer sharp and blurs the rest by distance.

Requirements and fallbacks: HTTPS (WebGPU and device motion need a secure context); without WebGPU, supply a precompiled depth map with `src-depth` and render with WebGL (no depth of field or separate layers); iOS needs a user gesture for the gyro permission.

## When to use it

- Hero images and cards that should feel alive with no extra assets.
- Touch-first pages where tilt makes the image react.
- When the heavy part (live depth estimation) is acceptable. A lighter version can use a supplied depth map or sliced layers.

## Related

- [paper-candy](paper-candy.md): both build a sense of depth from flat layers.

## Linked component

- `components/media/parallax-image` (React wrapper around the real `img-auto-parallax` package; see its `reference/compare.md`)
