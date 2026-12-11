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

/** Matches linear interpolation between the exact keyframes sent to the browser. */
export function sample(motion: Motion, time: number): Sample {
    if (time >= motion.duration || motion.duration === 0) return { position: motion.target, velocity: 0 };
    const progress = (Math.max(0, time) / motion.duration) * (motion.points.length - 1);
    const index = Math.min(Math.floor(progress), motion.points.length - 2);
    const left = motion.points[index] ?? motion.target;
    const right = motion.points[index + 1] ?? motion.target;
    return {
        position: left + (right - left) * (progress - index),
        velocity: ((right - left) * (motion.points.length - 1) * 1000) / motion.duration,
    };
}

const linearSupport = new WeakMap<Window, boolean>();

/** Start the effect on the same document frame, without a pending play task. From src/track.ts (MIT, Kit Langton). */
function animateNow(element: HTMLElement, keyframes: Keyframe[], timing: KeyframeAnimationOptions): Animation {
    const animation = element.animate(keyframes, timing);
    const now = element.ownerDocument.timeline?.currentTime;
    if (typeof now === 'number' && animation.playState === 'running') animation.startTime = now;
    return animation;
}

function supportsLinear(element: HTMLElement): boolean {
    const view = element.ownerDocument.defaultView;
    if (!view) return false;
    let supported = linearSupport.get(view);
    if (supported === undefined) {
        supported = view.CSS?.supports('animation-timing-function', 'linear(0, 1)') ?? false;
        linearSupport.set(view, supported);
    }
    return supported;
}

/** One animation owner per property. From src/track.ts of rolling-number (MIT, Kit Langton). */
export class Track {
    private animation: Animation | undefined;
    private motion: Motion | undefined;
    private value = 0;

    constructor(
        private element: HTMLElement,
        private property: 'transform' | 'opacity',
    ) {}

    read(): Sample {
        const time = this.animation?.currentTime;
        return this.animation && this.motion
            ? sample(this.motion, typeof time === 'number' ? time : 0)
            : { position: this.value, velocity: 0 };
    }

    set(value: number, format: (value: number) => string): void {
        this.cancel();
        this.value = value;
        this.element.style.setProperty(this.property, format(value));
    }

    play(motion: Motion, format: (value: number) => string, done?: () => void): void {
        this.cancel();
        this.value = motion.target;
        this.element.style.setProperty(this.property, format(motion.target));
        if (!motion.duration || motion.points.every((point) => point === motion.target)) {
            done?.();
            return;
        }
        const first = motion.points[0] ?? motion.target;
        const distance = motion.target - first;
        const compactOpacity = this.property === 'opacity' && supportsLinear(this.element);
        const compact = this.property === 'transform' && Math.abs(distance) > 0.00001 && supportsLinear(this.element);
        const keyframes = compactOpacity
            ? [{ opacity: 0 }, { opacity: 1 }]
            : compact
              ? [{ [this.property]: format(first) }, { [this.property]: format(motion.target) }]
              : motion.points.map((point) => ({ [this.property]: format(point) }));
        const easing = compactOpacity
            ? `linear(${motion.points.map(format).join(',')})`
            : compact
              ? `linear(${motion.points.map((point) => Number(((point - first) / distance).toFixed(6))).join(',')})`
              : 'linear';
        const animation = animateNow(this.element, keyframes, { duration: motion.duration, easing });
        this.animation = animation;
        this.motion = motion;
        animation.onfinish = () => {
            if (this.animation !== animation) return;
            this.animation = undefined;
            this.motion = undefined;
            animation.onfinish = null;
            animation.cancel();
            done?.();
        };
    }

    cancel(): void {
        if (this.animation) {
            this.animation.onfinish = null;
            this.animation.cancel();
            this.animation = undefined;
        }
        this.motion = undefined;
    }
}
