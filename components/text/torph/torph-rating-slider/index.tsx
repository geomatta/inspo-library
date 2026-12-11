'use client';

import './torph-rating-slider.css';
import {
    useCallback,
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type CSSProperties,
    type ReactElement,
} from 'react';
import { TextMorph } from 'torph/react';
import { useWebHaptics } from 'web-haptics/react';
import { cn } from '@/styles/utils';

/**
 * Rating slider: a face slides along a rail and a word beside it morphs from one rating to
 * the next. The mouth bends with the mood and the face pops as it lands. The library `torph`
 * owns the word morph. This wrapper owns layout, style and the spring physics. The words
 * and colours come in through props.
 */

const REDUCED = '(prefers-reduced-motion: reduce)';

const subscribeReduced = (onChange: () => void): (() => void) => {
    const query = window.matchMedia(REDUCED);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
};

const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeReduced,
        () => window.matchMedia(REDUCED).matches,
        () => false,
    );

const FRAME = 1000 / 60;

type Motion = {
    /** One fixed step. `false` parks the loop until the next wake. */
    step: () => boolean;
    paint: () => void;
};

// Fixed step, so a 120 Hz display integrates the same as a 60 Hz one, and parked
// between gestures rather than holding a frame loop open while at rest.
const useMotionLoop = (setup: () => Motion | null): (() => void) => {
    // Read once, on mount: everything it closes over that changes lives in a ref.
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
};

const POP_KICK = 0.9;
const POP_STIFFNESS = 0.24;
const POP_DAMPING = 0.58;
const WORD_GAP = 26; // px from the centre of the face to the word; the CSS offsets by the same
const MOUTH_GLIDE = 0.16; // Share of the way to the new expression the mouth covers per frame
const MOUTH_BEND = 4.4; // viewBox units the middle of the mouth travels either side of flat

const mouthPath = (mood: number): string =>
    `M7.8 15.2Q12 ${(15.2 + (mood * 2 - 1) * MOUTH_BEND).toFixed(2)} 16.2 15.2`;

export type Rating = {
    /** The word shown beside the face. */
    word: string;
    /** CSS colour of the face and the word. */
    tone: string;
};

export type RatingSliderProps = {
    /** Ratings from worst to best. At least two. */
    ratings: readonly Rating[];
    /** Accessible name of the slider. */
    label: string;
    /** Start index. Default is the middle one. */
    initialIndex?: number;
    /** Cycle the ratings until the first interaction. Default true. */
    autoPlay?: boolean;
    /** Time between idle steps in ms. Default 1800. */
    interval?: number;
    /** Called with the new index. */
    onChange?: (index: number) => void;
    className?: string;
};

export function RatingSlider({
    ratings,
    label,
    initialIndex,
    autoPlay = true,
    interval = 1800,
    onChange,
    className,
}: RatingSliderProps): ReactElement {
    const last = ratings.length - 1;
    const start = initialIndex ?? Math.floor(last / 2);

    const [rating, setRating] = useState(start);
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const faceRef = useRef<HTMLSpanElement>(null);
    const mouthRef = useRef<SVGPathElement>(null);
    const railRef = useRef<HTMLDivElement>(null);
    const wordRef = useRef<HTMLSpanElement>(null);
    const dotsRef = useRef<(HTMLSpanElement | null)[]>([]);
    const state = useRef({
        pop: 0,
        vel: 0,
        mood: start / last,
        curve: start / last,
        reduced: false,
    });

    const wake = useMotionLoop(() => {
        const face = faceRef.current;
        const mouth = mouthRef.current;
        if (!face || !mouth) return null;
        const s = state.current;

        return {
            step: () => {
                if (s.reduced) {
                    s.pop = 0;
                    s.vel = 0;
                    s.curve = s.mood;
                    return false;
                }
                s.vel = (s.vel - s.pop * POP_STIFFNESS) * POP_DAMPING;
                s.pop += s.vel;
                s.curve += (s.mood - s.curve) * MOUTH_GLIDE;
                if (
                    Math.abs(s.vel) < 0.002 &&
                    Math.abs(s.pop) < 0.002 &&
                    Math.abs(s.mood - s.curve) < 0.001
                ) {
                    s.pop = 0;
                    s.vel = 0;
                    s.curve = s.mood;
                    return false;
                }
                return true;
            },
            paint: () => {
                face.style.transform = `translate(-50%, -50%) scale(${1 + s.pop * 0.22}) rotate(${s.pop * 5}deg)`;
                mouth.setAttribute('d', mouthPath(s.curve));
            },
        };
    });

    const choose = useCallback(
        (next: number) => {
            const s = state.current;
            // Kicked in the direction of travel, so a slide up and a slide down differ.
            s.vel = POP_KICK * (next > rating ? 0.1 : -0.1);
            s.pop = POP_KICK * 0.25;
            s.mood = next / last;
            setRating(next);
            onChange?.(next);
            trigger('selection');
            wake();
        },
        [rating, last, onChange, trigger, wake],
    );

    useEffect(() => {
        state.current.reduced = reducedMotion;
    }, [reducedMotion]);

    useEffect(() => {
        if (!autoPlay || taken || reducedMotion) return;
        const id = window.setInterval(() => choose((rating + 1) % ratings.length), interval);
        return () => window.clearInterval(id);
    }, [autoPlay, taken, reducedMotion, rating, choose, interval, ratings.length]);

    const side = rating > last / 2 ? 'left' : 'right';

    // A long word reaches past its neighbour, so the dots it covers yield as it grows.
    useEffect(() => {
        const rail = railRef.current;
        const word = wordRef.current;
        if (!rail || !word) return;

        const sync = (): void => {
            const step = rail.clientWidth / last;
            const reach = WORD_GAP + word.offsetWidth;
            dotsRef.current.forEach((dot, i) => {
                const away = (i - rating) * (side === 'right' ? 1 : -1);
                dot?.setAttribute(
                    'data-covered',
                    String(away === 0 || (away > 0 && away * step < reach)),
                );
            });
        };

        const observer = new ResizeObserver(sync);
        observer.observe(word);
        observer.observe(rail);
        return () => observer.disconnect();
    }, [rating, side, last]);

    const { word, tone } = ratings[rating]!;

    return (
        <div data-torph-rating-slider="" className={cn(className)}>
            <input
                data-part="input"
                type="range"
                min={0}
                max={last}
                value={rating}
                aria-label={label}
                aria-valuetext={word}
                onChange={(event) => {
                    const next = Number(event.target.value);
                    setTaken(true);
                    if (next !== rating) choose(next);
                }}
            />

            <div data-part="rail" ref={railRef}>
                {ratings.map((entry, i) => (
                    <span
                        key={entry.word}
                        data-part="dot"
                        style={{ left: `${(i / last) * 100}%` }}
                        ref={(el) => {
                            dotsRef.current[i] = el;
                        }}
                        aria-hidden="true"
                    />
                ))}

                <span data-part="pin" style={{ left: `${(rating / last) * 100}%` }} data-side={side}>
                    <span data-part="word" ref={wordRef} style={{ color: tone } as CSSProperties}>
                        <TextMorph>{word}</TextMorph>
                    </span>

                    <span data-part="face" ref={faceRef} style={{ background: tone }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="8.8" cy="9.4" r="1.5" />
                            <circle cx="15.2" cy="9.4" r="1.5" />
                            <path ref={mouthRef} d={mouthPath(rating / last)} />
                        </svg>
                    </span>
                </span>
            </div>
        </div>
    );
}
