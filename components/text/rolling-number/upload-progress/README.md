# Rolling number: upload progress

A file row with a rolling percent and a progress bar. "Upload chunk" adds 10 percent, "Restart" resets to 0. Built from the "Upload" example on <https://rolling.kitlangton.dev/>.

The rolling is done by the real library `@kitlangton/rolling-number` by Kit Langton (MIT), <https://github.com/kitlangton/rolling-number>. This folder only wraps it.

## Install

```sh
pnpm add @kitlangton/rolling-number@0.4.1
```

The component imports `@kitlangton/rolling-number/styles.css` once.

## Use

```tsx
<UploadProgress
  title="Upload"
  fileName="demo.mov"
  fileMeta="24 MB"
  initialProgress={0.64}
  chunkLabel="Upload chunk"
  doneLabel="Uploaded"
  restartLabel="Restart"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `title` | none | Card heading |
| `fileName`, `fileMeta` | none | File row text |
| `initialProgress` | 0 | Start value, 0 to 1 |
| `chunk` | 0.1 | Added per click |
| `chunkLabel`, `doneLabel`, `restartLabel` | none | Button text |
| `restartAriaLabel` | text | Accessible name of restart |
| `duration` | 500 | Roll and bar time in ms |
| `motionBlur` | true | Vertical blur on the wheels |
| `locales` | `en-US` | Number locale |
| `onProgress` | none | Called with the new value |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The file name, size, copy and the start value 0.64 live in `demo.tsx`.

## Notes

A mouse or touch click animates. Keyboard activation jumps. The bar is a `scaleX` transform on the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
