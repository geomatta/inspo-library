# Prompt: Sling Button (install from React Bits)

Add a "sling" send button to a React project: the user pulls a round pad away from its seat and releases to send.

Do not write this component yourself and do not copy it from another repo. Install the original:

1. Run `npx shadcn@latest add @react-bits/SlingButton-TS-CSS` (or the JS, or Tailwind variants listed on https://reactbits.dev/micro/sling-button). It installs `motion`, `@hugeicons/react` and `@hugeicons/core-free-icons`.
2. Use it: `<SlingButton onSend={...} />`. Props: `size` 56, `strokeWidth` 3, `armAt` 48, `maxPull` 160, `launchSpeed` 2600, `recoil` 0.2, `flight` 120, `particles` 14, `spread` 60, `axis` `any | horizontal | vertical`, `tapSends` true, `disabled`, `ariaLabel` `Send`, and the colours `padColor`, `iconColor`, `accentColor`, `wellColor`, `bandColor`.
3. The source link used `strokeWidth=5` and `launchSpeed=3000`.
4. Licence: MIT + Commons Clause. Use it inside the app or site. Do not resell or redistribute it.

## Verification
- Drag the pad away: the band stretches and the ring fills; release past the ring: the pad springs back, particles fly, `onSend` fires.
- Release before the ring: it cancels, `onSend` does not fire.
- Tap, Enter and Space send (unless `tapSends` is false for tap). Escape cancels a pull.
- Reduced motion: no flight, `onSend` still fires.
- Touch: the pad follows the finger, the page does not scroll while pulling.
