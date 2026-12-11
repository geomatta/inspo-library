'use client';

import { useEffect, useRef, type RefObject } from 'react';

/**
 * Gallery-only helper for `preview.tsx` files: plays a looping, scripted interaction on a demo
 * so a card shows the component working without anyone touching it. It dispatches the same DOM
 * events a person would (pointer, mouse, keyboard, input), so the component runs its own code.
 * Not part of any component's copy-paste files.
 *
 * ```tsx
 * export default function Preview() {
 *     const ref = useRef<HTMLDivElement>(null);
 *     useScenario(ref, async (s) => {
 *         await s.click('[data-part="like"]');
 *         await s.wait(1200);
 *     });
 *     return <div ref={ref}><Demo /></div>;
 * }
 * ```
 * The script runs once per loop and the loop repeats until the preview unmounts. It does not run
 * under `prefers-reduced-motion`; the card then shows the demo's first frame.
 */

type Point = { x: number; y: number };

export type Stage = {
    /** Wait `ms` milliseconds. */
    wait: (ms: number) => Promise<void>;
    /** Resolve a selector (or element) inside the demo. Waits up to 2 s for it to appear. */
    find: <T extends Element = HTMLElement>(target: string | Element) => Promise<T>;
    /** Press and release on an element, like a mouse click or a tap. */
    click: (target: string | Element, at?: Point) => Promise<void>;
    /** Press, hold for `ms`, release (long press). */
    hold: (target: string | Element, ms: number) => Promise<void>;
    /** Pointer moves over an element without pressing. */
    hover: (target: string | Element) => Promise<void>;
    /**
     * Press on an element, move by `dx`/`dy` pixels over `ms`, release. Offsets are screen pixels in
     * the unscaled demo (the card's scale is read and applied for you).
     */
    drag: (
        target: string | Element,
        move: { dx?: number; dy?: number; ms?: number; release?: boolean },
    ) => Promise<void>;
    /** Key press on an element (keydown, then keyup; Enter and Space on a button also click it). */
    key: (target: string | Element, key: string) => Promise<void>;
    /** Choose a value in a native `<select>`, firing the `input` and `change` a pick fires (script cannot open the native picker). */
    select: (target: string | Element, value: string) => Promise<void>;
    /** Set an input's value the way typing does (fires `input` and `change`). */
    set: (target: string | Element, value: string) => Promise<void>;
    /** Type characters one by one into an input. */
    type: (target: string | Element, text: string, gap?: number) => Promise<void>;
};

// After unmount a wait never settles, so nothing rejects and a promise the script left un-awaited
// (for example a drag that runs beside a value change) cannot become an unhandled error.
const sleep = (ms: number, alive: () => boolean): Promise<void> =>
    new Promise((resolve) => {
        setTimeout(() => {
            if (alive()) resolve();
        }, ms);
    });

const centre = (el: Element, at?: Point): Point => {
    const r = el.getBoundingClientRect();
    return { x: r.left + (at?.x ?? r.width / 2), y: r.top + (at?.y ?? r.height / 2) };
};

let nextPointer = 1000;

const pointer = (el: Element, type: string, p: Point, id: number, down: boolean): void => {
    const init = {
        bubbles: true,
        cancelable: true,
        composed: true,
        clientX: p.x,
        clientY: p.y,
        pointerId: id,
        pointerType: 'mouse',
        isPrimary: true,
        button:
            type === 'pointermove' || type === 'pointerenter' || type === 'pointerover' ? -1 : 0,
        buttons: down ? 1 : 0,
        view: window,
    };
    el.dispatchEvent(new PointerEvent(type, init));
    const mouse = type.replace('pointer', 'mouse');
    if (
        mouse !== 'mousecancel' &&
        mouse !== 'mouseenter' &&
        mouse !== 'mouseover' &&
        mouse !== type
    ) {
        el.dispatchEvent(new MouseEvent(mouse, init));
    } else if (mouse === 'mouseenter' || mouse === 'mouseover') {
        el.dispatchEvent(new MouseEvent(mouse, init));
    }
};

/**
 * Synthetic pointers are not known to the browser, so capture calls on them would throw. While any
 * scenario runs, ids from 1000 up are accepted without calling the browser.
 */
let running = 0;
let restore: (() => void) | null = null;
const holdCapturePatch = (): (() => void) => {
    if (running++ === 0) {
        const proto = Element.prototype;
        const { setPointerCapture, releasePointerCapture, hasPointerCapture } = proto;
        proto.setPointerCapture = function (id: number) {
            if (id >= 1000) return;
            setPointerCapture.call(this, id);
        };
        proto.releasePointerCapture = function (id: number) {
            if (id >= 1000) return;
            releasePointerCapture.call(this, id);
        };
        proto.hasPointerCapture = function (id: number) {
            return id >= 1000 ? true : hasPointerCapture.call(this, id);
        };
        restore = () => {
            proto.setPointerCapture = setPointerCapture;
            proto.releasePointerCapture = releasePointerCapture;
            proto.hasPointerCapture = hasPointerCapture;
        };
    }
    return () => {
        if (--running === 0) restore?.();
    };
};

const makeStage = (root: RefObject<HTMLElement | null>, alive: () => boolean): Stage => {
    const wait = (ms: number) => sleep(ms, alive);

    const find: Stage['find'] = async <T extends Element>(target: string | Element): Promise<T> => {
        if (typeof target !== 'string') return target as T;
        for (let i = 0; i < 40; i++) {
            const el = root.current?.querySelector<T>(target);
            if (el) return el;
            await wait(50);
        }
        throw new Error(`preview scenario: "${target}" not found`);
    };

    /** On-screen pixels per demo pixel: the card scales the demo down. */
    const scaleOf = (el: Element): number => {
        const box = el.getBoundingClientRect();
        const w = (el as HTMLElement).offsetWidth || box.width;
        return w > 0 ? box.width / w : 1;
    };

    const press = (el: Element, p: Point, id: number) => {
        pointer(el, 'pointerover', p, id, false);
        pointer(el, 'pointerenter', p, id, false);
        pointer(el, 'pointerdown', p, id, true);
        (el as HTMLElement).focus?.({ preventScroll: true });
    };

    const release = (el: Element, p: Point, id: number, click: boolean) => {
        pointer(el, 'pointerup', p, id, false);
        if (click)
            el.dispatchEvent(
                new MouseEvent('click', {
                    bubbles: true,
                    cancelable: true,
                    clientX: p.x,
                    clientY: p.y,
                    view: window,
                    detail: 1,
                }),
            );
    };

    return {
        wait,
        find,
        async click(target, at) {
            const el = await find(target);
            const p = centre(el, at);
            const id = nextPointer++;
            press(el, p, id);
            await wait(70);
            release(el, p, id, true);
        },
        async hold(target, ms) {
            const el = await find(target);
            const p = centre(el);
            const id = nextPointer++;
            press(el, p, id);
            try {
                await wait(ms);
            } finally {
                release(el, p, id, false);
            }
        },
        async hover(target) {
            const el = await find(target);
            const p = centre(el);
            const id = nextPointer++;
            pointer(el, 'pointerover', p, id, false);
            pointer(el, 'pointerenter', p, id, false);
            pointer(el, 'pointermove', p, id, false);
        },
        async drag(target, { dx = 0, dy = 0, ms = 700, release: end = true }) {
            const el = await find(target);
            const k = scaleOf(el);
            const from = centre(el);
            const id = nextPointer++;
            press(el, from, id);
            const steps = Math.max(6, Math.round(ms / 16));
            try {
                for (let i = 1; i <= steps; i++) {
                    const t = i / steps;
                    const e = 1 - (1 - t) * (1 - t);
                    const p = { x: from.x + dx * k * e, y: from.y + dy * k * e };
                    pointer(el, 'pointermove', p, id, true);
                    await wait(ms / steps);
                }
            } finally {
                if (end) release(el, { x: from.x + dx * k, y: from.y + dy * k }, id, false);
            }
        },
        async key(target, key) {
            const el = await find(target);
            (el as HTMLElement).focus?.({ preventScroll: true });
            const init = { key, bubbles: true, cancelable: true, composed: true };
            el.dispatchEvent(new KeyboardEvent('keydown', init));
            await wait(60);
            el.dispatchEvent(new KeyboardEvent('keyup', init));
            if ((key === 'Enter' || key === ' ') && el instanceof HTMLButtonElement) el.click();
        },
        async select(target, value) {
            const el = await find<HTMLSelectElement>(target);
            el.value = value;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        },
        async set(target, value) {
            const el = (await find(target)) as HTMLInputElement | HTMLTextAreaElement;
            const proto =
                el instanceof HTMLTextAreaElement
                    ? HTMLTextAreaElement.prototype
                    : HTMLInputElement.prototype;
            Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(el, value);
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        },
        async type(target, text, gap = 90) {
            const el = (await find(target)) as HTMLInputElement | HTMLTextAreaElement;
            el.focus?.({ preventScroll: true });
            let value = '';
            for (const ch of text) {
                value += ch;
                const proto =
                    el instanceof HTMLTextAreaElement
                        ? HTMLTextAreaElement.prototype
                        : HTMLInputElement.prototype;
                Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(el, value);
                el.dispatchEvent(
                    new InputEvent('input', { bubbles: true, data: ch, inputType: 'insertText' }),
                );
                await wait(gap);
            }
        },
    };
};

/** Run `script` in a loop on the demo inside `root`. Stops on unmount and under reduced motion. */
export function useScenario(
    root: RefObject<HTMLElement | null>,
    script: (stage: Stage) => Promise<void>,
): void {
    const latest = useRef(script);
    useEffect(() => {
        latest.current = script;
    });
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let alive = true;
        const releasePatch = holdCapturePatch();
        const stage = makeStage(root, () => alive);
        void (async () => {
            try {
                await stage.wait(900);
                while (alive) await latest.current(stage);
            } catch (error) {
                // An element that never appeared ends this preview quietly; the demo still shows.
                if (process.env.NODE_ENV !== 'production') console.warn(error);
            }
        })();
        return () => {
            alive = false;
            releasePatch();
        };
    }, [root]);
}
