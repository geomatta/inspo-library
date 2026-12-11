'use client';

import {
    useCallback,
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type ChangeEvent,
    type ReactElement,
} from 'react';
import { TextMorph } from 'torph/react';
import { useWebHaptics } from 'web-haptics/react';
import { cn } from '@/styles/utils';
import './range-shove.css';

/**
 * Range shove: a two-thumb range slider with a value bubble on each thumb. When the thumbs
 * meet, the bubbles squash and lean away from each other. The library `torph` (TextMorph)
 * morphs the digits. This wrapper owns the track, the physics and the two native inputs.
 * Content comes in through props.
 */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        (notify) => {
            const media = window.matchMedia(REDUCED_QUERY);
            media.addEventListener('change', notify);
            return () => media.removeEventListener('change', notify);
        },
        () => window.matchMedia(REDUCED_QUERY).matches,
        () => false,
    );
}

// Fixed-step loop: a 120 Hz display integrates like a 60 Hz one, and it parks between gestures.
const FRAME = 1000 / 60;

type Motion = {
    /** One fixed step. `false` parks the loop until the next wake. */
    step: () => boolean;
    paint: () => void;
};

function useMotionLoop(setup: () => Motion | null): () => void {
    const setupRef = useRef(setup);
    const wakeRef = useRef<() => void>(() => {});

    useEffect(() => {
        const motion = setupRef.current();
        if (!motion) return;

        let raf = 0;
        let last = 0;
        let acc = 0;
        let moving = true;

        const frame = (now: number): void => {
            acc = Math.min(acc + (now - last), 120);
            last = now;
            while (acc >= FRAME) {
                moving = motion.step();
                acc -= FRAME;
            }
            motion.paint();
            raf = moving ? requestAnimationFrame(frame) : 0;
        };

        wakeRef.current = () => {
            moving = true;
            if (raf) return;
            last = performance.now();
            acc = 0;
            raf = requestAnimationFrame(frame);
        };
        wakeRef.current();

        return () => {
            wakeRef.current = () => {};
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    return useCallback(() => wakeRef.current(), []);
}

const THUMB = 18; // The inputs' own thumbs are sized to match, so both map a pointer alike

// A bob on a spring pinned to each thumb: how far it trails is how far it leans.
const STIFFNESS = 0.16;
const DAMPING = 0.67;
const MAX_TILT = 28;
const SOFT = 30; // px of trail at one radian of tanh, past it the lean saturates
const TAIL = 9; // px the tail hangs below the bubble, its tip is the pivot
const RADIUS = 14; // px of corner rounding on the bubble, per the stylesheet

const SHOVE_PAD = 10; // px of closeness at which the pair start to squash
const SHOVE_CLEAR = 2; // px of daylight they hold once they meet
const SHOVE_LEAN = 90; // deg, however far it takes, up to lying flat on the tail
const SHOVE_STIFFNESS = 0.2;
const SHOVE_DAMPING = 0.62;

type Bob = { x: number; lag: number; vel: number };
type Box = { half: number; top: number; bottom: number };
type Pt = { x: number; y: number };
type Size = { width: number; height: number };

const thumbX = (value: number, max: number, width: number): number =>
    THUMB / 2 + (value / max) * Math.max(0, width - THUMB);

const swing = (bob: Bob): void => {
    bob.vel = (bob.vel + (bob.x - bob.lag) * STIFFNESS) * DAMPING;
    bob.lag += bob.vel;
};

const settled = (bob: Bob): boolean => Math.abs(bob.vel) < 0.02 && Math.abs(bob.x - bob.lag) < 0.05;

const tiltOf = (bob: Bob): number => MAX_TILT * Math.tanh((bob.lag - bob.x) / SOFT);

const stretchOf = (bob: Bob): number => Math.min(Math.abs(bob.vel) * 0.006, 0.13);

const scaleXof = (stretch: number, squash: number): number => (1 - stretch * 0.7) * (1 - squash);

const bubbleTransform = (tilt: number, stretch: number, squash = 0): string =>
    `translateX(-50%) rotate(${tilt}deg) scale(${scaleXof(stretch, squash)}, ${1 + stretch})`;

const sizeOf = (bubble: HTMLElement): Size => ({
    width: bubble.offsetWidth,
    height: bubble.offsetHeight,
});

const boxOf = (size: Size, kx: number, ky: number): Box => ({
    half: (size.width / 2) * kx,
    top: -(TAIL + size.height) * ky,
    bottom: -TAIL * ky,
});

// The body's box inset by its corner radius: a rounded rectangle is that box swept by a disc,
// so two of them meet arc to arc once the boxes are 2 radii apart. Swung about the tail tip at x.
const cornersOf = (box: Box, tilt: number, x: number): Pt[] => {
    const sin = Math.sin((tilt * Math.PI) / 180);
    const cos = Math.cos((tilt * Math.PI) / 180);
    const half = Math.max(box.half - RADIUS, 0);
    const at = (px: number, py: number): Pt => ({
        x: x + px * cos - py * sin,
        y: px * sin + py * cos,
    });
    return [
        at(-half, box.top + RADIUS),
        at(half, box.top + RADIUS),
        at(half, box.bottom - RADIUS),
        at(-half, box.bottom - RADIUS),
    ];
};

const spanOn = (poly: Pt[], nx: number, ny: number): { min: number; max: number } => {
    let min = Infinity;
    let max = -Infinity;
    for (const p of poly) {
        const d = p.x * nx + p.y * ny;
        min = Math.min(min, d);
        max = Math.max(max, d);
    }
    return { min, max };
};

const overlaps = (a: Pt[], b: Pt[]): boolean => {
    for (const poly of [a, b]) {
        for (let i = 0; i < 2; i += 1) {
            const p = poly[i]!;
            const q = poly[i + 1]!;
            const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
            const spanA = spanOn(a, (q.y - p.y) / len, (p.x - q.x) / len);
            const spanB = spanOn(b, (q.y - p.y) / len, (p.x - q.x) / len);
            if (spanB.min > spanA.max || spanA.min > spanB.max) return false;
        }
    }
    return true;
};

const edgeDist = (v: Pt, p: Pt, q: Pt): number => {
    const ex = q.x - p.x;
    const ey = q.y - p.y;
    const along = ex * ex + ey * ey;
    const t = along ? Math.min(Math.max(((v.x - p.x) * ex + (v.y - p.y) * ey) / along, 0), 1) : 0;
    return Math.hypot(v.x - p.x - t * ex, v.y - p.y - t * ey);
};

// Daylight between two leaning bodies, negative once they cross. Their closest approach, not
// their horizontal extents: bodies tilted into a V meet on their near corners.
const gapBetween = (a: Pt[], b: Pt[]): number => {
    let near = Infinity;
    for (const [poly, other] of [
        [a, b],
        [b, a],
    ] as const) {
        for (const v of poly) {
            for (let i = 0; i < other.length; i += 1) {
                near = Math.min(near, edgeDist(v, other[i]!, other[(i + 1) % other.length]!));
            }
        }
    }
    return (overlaps(a, b) ? -near : near) - 2 * RADIUS;
};

export type RangeShoveValue = { lo: number; hi: number };

export type RangeShoveProps = {
    /** Start range. */
    initial: RangeShoveValue;
    /** Upper end of the range. Lower end is 0. Default 100. */
    max?: number;
    /** Units always held between the thumbs, so both stay grabbable. Default 8. */
    gap?: number;
    /** Format shown in each bubble and announced. Default `$32`. */
    format?: (value: number) => string;
    /** Accessible names of the two inputs. */
    minLabel: string;
    maxLabel: string;
    /** Called when the user moves a thumb. */
    onChange?: (range: RangeShoveValue) => void;
    className?: string;
};

const defaultFormat = (value: number): string => `$${value}`;

export function RangeShove({
    initial,
    max = 100,
    gap = 8,
    format = defaultFormat,
    minLabel,
    maxLabel,
    onChange,
    className,
}: RangeShoveProps): ReactElement {
    const [range, setRange] = useState<RangeShoveValue>(initial);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const trackRef = useRef<HTMLDivElement>(null);
    const fillRef = useRef<HTMLDivElement>(null);
    const loRef = useRef<HTMLDivElement>(null);
    const hiRef = useRef<HTMLDivElement>(null);
    const loBubbleRef = useRef<HTMLDivElement>(null);
    const hiBubbleRef = useRef<HTMLDivElement>(null);
    // From a ResizeObserver: read per frame, the bubbles' size would force a layout after every morph's writes.
    const sizes = useRef<{ lo: Size; hi: Size }>({
        lo: { width: 0, height: 0 },
        hi: { width: 0, height: 0 },
    });

    const state = useRef({
        lo: { x: 0, lag: 0, vel: 0 },
        hi: { x: 0, lag: 0, vel: 0 },
        shove: 0,
        shoveVel: 0,
        range: initial,
        width: 0,
        max,
    });

    const wake = useMotionLoop(() => {
        const track = trackRef.current;
        const fill = fillRef.current;
        const lo = loRef.current;
        const hi = hiRef.current;
        const loBubble = loBubbleRef.current;
        const hiBubble = hiBubbleRef.current;
        if (!track || !fill || !lo || !hi || !loBubble || !hiBubble) return null;

        const s = state.current;
        s.width = track.offsetWidth;
        s.lo.x = s.lo.lag = thumbX(s.range.lo, s.max, s.width);
        s.hi.x = s.hi.lag = thumbX(s.range.hi, s.max, s.width);
        const size = sizes.current;
        size.lo = sizeOf(loBubble);
        size.hi = sizeOf(hiBubble);

        return {
            step: () => {
                swing(s.lo);
                swing(s.hi);

                // How pressed together the pair are, 0 to 1: what lean and squash ride on.
                const need = (size.lo.width + size.hi.width) / 2 + SHOVE_PAD;
                const target = Math.max(0, need - (s.hi.x - s.lo.x)) / need;
                s.shoveVel = (s.shoveVel + (target - s.shove) * SHOVE_STIFFNESS) * SHOVE_DAMPING;
                s.shove += s.shoveVel;

                return (
                    !settled(s.lo) ||
                    !settled(s.hi) ||
                    Math.abs(s.shoveVel) > 0.001 ||
                    Math.abs(target - s.shove) > 0.002
                );
            },
            paint: () => {
                const squash = Math.min(Math.max(s.shove, 0), 1) * 0.16;
                const loStretch = stretchOf(s.lo);
                const hiStretch = stretchOf(s.hi);
                const loSwing = tiltOf(s.lo);
                const hiSwing = tiltOf(s.hi);
                const loBox = boxOf(size.lo, scaleXof(loStretch, squash), 1 + loStretch);
                const hiBox = boxOf(size.hi, scaleXof(hiStretch, squash), 1 + hiStretch);

                // Both tails stay pinned to their thumbs, so leaning further is the only way out
                // of an overlap. Monotonic in `lean`, so a bisection finds the shallowest one that
                // still leaves SHOVE_CLEAR between the bodies.
                const gapAt = (lean: number): number =>
                    gapBetween(
                        cornersOf(loBox, loSwing - lean, s.lo.x),
                        cornersOf(hiBox, hiSwing + lean, s.hi.x),
                    );

                let lean = 0;
                if (gapAt(0) < SHOVE_CLEAR) {
                    let over = SHOVE_LEAN;
                    for (let i = 0; i < 12; i += 1) {
                        const mid = (lean + over) / 2;
                        if (gapAt(mid) < SHOVE_CLEAR) lean = mid;
                        else over = mid;
                    }
                    lean = over;
                }

                lo.style.transform = `translateX(${s.lo.x}px)`;
                hi.style.transform = `translateX(${s.hi.x}px)`;
                loBubble.style.transform = bubbleTransform(loSwing - lean, loStretch, squash);
                hiBubble.style.transform = bubbleTransform(hiSwing + lean, hiStretch, squash);
                fill.style.transform = `translateX(${s.lo.x}px) scaleX(${
                    s.width ? (s.hi.x - s.lo.x) / s.width : 0
                })`;
            },
        };
    });

    useEffect(() => {
        const s = state.current;
        s.range = range;
        s.lo.x = thumbX(range.lo, s.max, s.width);
        s.hi.x = thumbX(range.hi, s.max, s.width);
        if (reducedMotion) {
            s.lo.lag = s.lo.x;
            s.hi.lag = s.hi.x;
            s.lo.vel = s.hi.vel = 0;
        }
        wake();
    }, [range, reducedMotion, wake]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const observer = new ResizeObserver(([entry]) => {
            const s = state.current;
            s.width = entry!.contentRect.width;
            s.lo.x = s.lo.lag = thumbX(s.range.lo, s.max, s.width);
            s.hi.x = s.hi.lag = thumbX(s.range.hi, s.max, s.width);
            s.lo.vel = s.hi.vel = 0;
            wake();
        });
        observer.observe(track);
        return () => observer.disconnect();
    }, [wake]);

    useEffect(() => {
        const loBubble = loBubbleRef.current;
        const hiBubble = hiBubbleRef.current;
        if (!loBubble || !hiBubble) return;
        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const [box] = entry.borderBoxSize;
                if (!box) continue;
                const size = { width: box.inlineSize, height: box.blockSize };
                if (entry.target === loBubble) sizes.current.lo = size;
                else sizes.current.hi = size;
            }
            wake();
        });
        observer.observe(loBubble);
        observer.observe(hiBubble);
        return () => observer.disconnect();
    }, [wake]);

    const drag = (edge: 'lo' | 'hi') => (event: ChangeEvent<HTMLInputElement>) => {
        const next = Number(event.target.value);
        const bounded: RangeShoveValue =
            edge === 'lo'
                ? { lo: Math.min(next, range.hi - gap), hi: range.hi }
                : { lo: range.lo, hi: Math.max(next, range.lo + gap) };
        if (bounded.lo === range.lo && bounded.hi === range.hi) return;
        void trigger('selection');
        setRange(bounded);
        onChange?.(bounded);
    };

    return (
        <div data-torph="range-shove" className={cn(className)}>
            <div data-part="track" ref={trackRef}>
                <div data-part="fill" ref={fillRef} />

                <input
                    data-part="input"
                    data-edge="lo"
                    type="range"
                    min={0}
                    max={max - gap}
                    value={range.lo}
                    aria-label={minLabel}
                    aria-valuetext={format(range.lo)}
                    onChange={drag('lo')}
                />
                <input
                    data-part="input"
                    data-edge="hi"
                    type="range"
                    min={gap}
                    max={max}
                    value={range.hi}
                    aria-label={maxLabel}
                    aria-valuetext={format(range.hi)}
                    onChange={drag('hi')}
                />

                <div data-part="anchor" data-edge="lo" ref={loRef}>
                    <span data-part="thumb" />
                    <div data-part="bubble" ref={loBubbleRef}>
                        <span data-part="value">
                            <TextMorph>{format(range.lo)}</TextMorph>
                        </span>
                    </div>
                </div>

                <div data-part="anchor" data-edge="hi" ref={hiRef}>
                    <span data-part="thumb" />
                    <div data-part="bubble" ref={hiBubbleRef}>
                        <span data-part="value">
                            <TextMorph>{format(range.hi)}</TextMorph>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
