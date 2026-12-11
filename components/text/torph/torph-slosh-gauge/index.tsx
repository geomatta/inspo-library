'use client';

import {
    useCallback,
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type KeyboardEvent,
    type PointerEvent,
    type ReactElement,
} from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import './torph-slosh-gauge.css';

/**
 * Slosh gauge: a tank whose liquid level springs to a target and rings on the surface.
 * The percentage inside is a Torph morph. The library `torph` owns the digit morph.
 * This wrapper owns the spring, the wave, the clipped second copy of the value and the input.
 */

const SLOSH_STIFFNESS = 0.09;
const SLOSH_DAMPING = 0.82;
const WAVE_STIFFNESS = 0.16;
const WAVE_DAMPING = 0.9;
const WAVE_DRIVE = 0.55;
const WAVE_SPEED = 0.24;
const POINTS = 24;
const TANK_W = 100; // viewBox units; the SVG stretches to the tank
const TANK_H = 60;
const FRAME = 1000 / 60;

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

const subscribeMotion = (notify: () => void): (() => void) => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
};
const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeMotion,
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        () => false,
    );

type Motion = {
    /** One fixed step. `false` parks the loop until the next wake. */
    step: () => boolean;
    paint: () => void;
};

// Fixed-step, so a 120 Hz display integrates the same as a 60 Hz one, and parked
// between gestures rather than holding a frame loop open at rest.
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

export type SloshGaugeProps = {
    /** Accessible name of the slider. */
    label: string;
    /** Levels from 0 to 1 the gauge fills to in turn. The first is the start level. */
    levels: readonly number[];
    /** Time between automatic fills in ms. Default 2600. Stops once the user takes over. */
    fillEvery?: number;
    /** Keyboard step as a fraction of full. Default 0.05. */
    keyStep?: number;
    onChange?: (level: number) => void;
    className?: string;
};

export function SloshGauge({
    label,
    levels,
    fillEvery = 2600,
    keyStep = 0.05,
    onChange,
    className,
}: SloshGaugeProps): ReactElement {
    const first = levels[0] ?? 0.5;
    const [level, setLevel] = useState(first);
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();

    const tankRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const overRef = useRef<HTMLDivElement>(null);

    const state = useRef({ level: first, vel: 0, wave: 0, waveVel: 0, phase: 0, target: first, reduced: false });

    const wake = useMotionLoop(() => {
        const path = pathRef.current;
        const over = overRef.current;
        if (!path || !over) return null;
        const s = state.current;

        return {
            step: () => {
                if (s.reduced) {
                    s.level = s.target;
                    s.vel = s.wave = s.waveVel = 0;
                    return false;
                }
                s.vel = (s.vel + (s.target - s.level) * SLOSH_STIFFNESS) * SLOSH_DAMPING;
                s.level += s.vel;
                // The surface is driven by the body's own movement, then rings on its own.
                s.waveVel = (s.waveVel - s.wave * WAVE_STIFFNESS) * WAVE_DAMPING - s.vel * WAVE_DRIVE;
                s.wave += s.waveVel;
                s.phase += WAVE_SPEED;
                return (
                    Math.abs(s.vel) > 0.0004 ||
                    Math.abs(s.target - s.level) > 0.001 ||
                    Math.abs(s.wave) > 0.02 ||
                    Math.abs(s.waveVel) > 0.01
                );
            },
            paint: () => {
                const base = TANK_H - s.level * TANK_H;
                const amp = clamp(s.wave * 22, -7, 7);
                let d = '';
                const surface: string[] = [];
                for (let i = 0; i <= POINTS; i += 1) {
                    const t = i / POINTS;
                    const x = t * TANK_W;
                    const y = base + amp * Math.sin(s.phase + t * Math.PI * 2.2) + amp * 0.5 * (t - 0.5);
                    d += `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`;
                    surface.push(`${(t * 100).toFixed(2)}% ${((y / TANK_H) * 100).toFixed(2)}%`);
                }
                path.setAttribute('d', `${d}L${TANK_W} ${TANK_H}L0 ${TANK_H}Z`);
                // The same surface in the value's own box, so the digits under it read dark.
                over.style.clipPath = `polygon(${surface.join(',')},100% 100%,0 100%)`;
            },
        };
    });

    useEffect(() => {
        state.current.target = level;
        state.current.reduced = reducedMotion;
        wake();
    }, [level, reducedMotion, wake]);

    useEffect(() => {
        if (taken || reducedMotion || levels.length < 2) return;
        let step = 0;
        const id = window.setInterval(() => {
            step = (step + 1) % levels.length;
            setLevel(levels[step]!);
        }, fillEvery);
        return () => window.clearInterval(id);
    }, [taken, reducedMotion, levels, fillEvery]);

    const change = (next: number): void => {
        setTaken(true);
        setLevel(next);
        onChange?.(next);
    };

    const scrub = (event: PointerEvent): void => {
        const tank = tankRef.current;
        if (!tank) return;
        const rect = tank.getBoundingClientRect();
        change(clamp(1 - (event.clientY - rect.top) / rect.height, 0, 1));
    };

    const onKeyDown = (event: KeyboardEvent): void => {
        const steps: Record<string, number> = {
            ArrowDown: -keyStep,
            ArrowLeft: -keyStep,
            ArrowUp: keyStep,
            ArrowRight: keyStep,
            PageDown: -keyStep * 2,
            PageUp: keyStep * 2,
        };
        let next: number | undefined;
        if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = 1;
        else if (steps[event.key] !== undefined) next = clamp(level + steps[event.key]!, 0, 1);
        if (next === undefined) return;
        event.preventDefault();
        change(next);
    };

    const percent = Math.round(level * 100);
    const value = `${percent}%`;

    return (
        <div data-torph="slosh-gauge" data-part="root" className={cn('w-full', className)}>
            <div data-part="value">
                <TextMorph>{value}</TextMorph>
            </div>
            <div data-part="value" data-over="" ref={overRef} aria-hidden="true">
                <TextMorph>{value}</TextMorph>
            </div>
            <div
                data-part="tank"
                ref={tankRef}
                role="slider"
                tabIndex={0}
                aria-label={label}
                aria-orientation="vertical"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                aria-valuetext={value}
                onKeyDown={onKeyDown}
                onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    scrub(event);
                }}
                onPointerMove={(event) => {
                    if (event.buttons) scrub(event);
                }}
            >
                <svg data-part="liquid" viewBox={`0 0 ${TANK_W} ${TANK_H}`} preserveAspectRatio="none" aria-hidden="true">
                    <path ref={pathRef} />
                </svg>
            </div>
        </div>
    );
}
