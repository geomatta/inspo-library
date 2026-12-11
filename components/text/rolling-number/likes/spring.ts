/**
 * Critically damped spring of the Rolling Number demo.
 *
 * Re-implemented from `spring()` in src/motion.ts and `springEasing()` in the demo's motion.ts
 * of https://github.com/kitlangton/rolling-number by Kit Langton, MIT License.
 * The maths is kept exactly: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t in 0..1, d = from - target,
 * sampled at 49 points. The same samples drive a CSS `linear(...)` easing.
 */

export interface Motion {
    readonly points: readonly number[];
    readonly duration: number;
    readonly target: number;
}

export interface Sample {
    position: number;
    velocity: number;
}

/** Critically damped spring, sampled once for native WAAPI playback. `duration` in ms, `velocity` in units per second. */
export function spring(from: number, target: number, velocity: number, duration: number): Motion {
    if (duration <= 0) return { points: [target, target], duration: 0, target };
    const seconds = duration / 1000;
    const distance = from - target;
    // Bound inherited energy after huge updates.
    const limit = (Math.max(Math.abs(distance), 1) * 12) / seconds;
    const inherited = Math.max(-limit, Math.min(limit, velocity)) * seconds;
    const points = Array.from({ length: 49 }, (_, index) => {
        if (index === 48) return target;
        const time = index / 48;
        return target + (distance + (inherited + 10 * distance) * time) * Math.exp(-10 * time);
    });
    return { points, duration, target };
}

/** The spring as a native easing string, for CSS transitions and WAAPI. */
export function springEasing(duration: number): string {
    return `linear(${spring(0, 1, 0, duration)
        .points.map((point) => point.toFixed(5))
        .join(',')})`;
}
