'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { previews } from '@/lib/previews.generated';

/** Width the demo is laid out at, in px. The frame scales it down to the card. */
const DESIGN_WIDTH = 640;

/**
 * Live preview of a component's demo on its gallery card. The demo's code loads and the demo
 * mounts only while the card is on screen; when it scrolls away the demo unmounts, so its
 * animation stops and costs nothing. Decorative: hidden from assistive tech, not focusable,
 * and clicks pass through to the card link.
 */
export function CardPreview({ path }: { path: string }) {
    const frame = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [Demo, setDemo] = useState<ComponentType | null>(null);
    const inner = useRef<HTMLDivElement>(null);
    const [box, setBox] = useState({ w: DESIGN_WIDTH / 2, h: 0, demoH: 0 });

    useEffect(() => {
        const el = frame.current;
        if (!el) return;
        const seen = new IntersectionObserver(
            ([entry]) => setVisible(entry?.isIntersecting ?? false),
            {
                threshold: 0.25,
                rootMargin: '80px 0px',
            },
        );
        seen.observe(el);
        // Scripted clicks inside a preview (`preview.tsx`) bubble up to the card link: mark them
        // handled so the link does not navigate. Real clicks never reach here (pointer-events: none).
        const keepOnCard = (event: Event) => event.preventDefault();
        el.addEventListener('click', keepOnCard);
        const sized = new ResizeObserver(([entry]) => {
            if (entry)
                setBox((b) => ({ ...b, w: entry.contentRect.width, h: entry.contentRect.height }));
        });
        sized.observe(el);
        return () => {
            seen.disconnect();
            sized.disconnect();
            el.removeEventListener('click', keepOnCard);
        };
    }, []);

    // The demo's own height decides whether it fits the frame; shrink it further when it does not.
    useEffect(() => {
        const el = inner.current;
        if (!el) return;
        const sized = new ResizeObserver(([entry]) => {
            if (entry) setBox((b) => ({ ...b, demoH: entry.borderBoxSize[0]?.blockSize ?? 0 }));
        });
        sized.observe(el);
        return () => sized.disconnect();
    }, [visible, Demo]);

    const widthScale = box.w / DESIGN_WIDTH;
    const scale =
        box.demoH > 0 && box.h > 0 ? Math.min(widthScale, (box.h * 0.92) / box.demoH) : widthScale;

    useEffect(() => {
        const load = previews[path];
        if (!visible || Demo || !load) return;
        let cancelled = false;
        void load().then((m) => {
            if (!cancelled) setDemo(() => m.default);
        });
        return () => {
            cancelled = true;
        };
    }, [visible, Demo, path]);

    return (
        <div
            ref={frame}
            aria-hidden="true"
            inert
            className="pointer-events-none relative aspect-16/10 overflow-hidden rounded-card bg-surface-sunken"
        >
            {visible && Demo && (
                <div
                    ref={inner}
                    className="absolute top-1/2 left-1/2"
                    style={{
                        width: DESIGN_WIDTH,
                        transform: `translate(-50%, -50%) scale(${scale})`,
                    }}
                >
                    <Demo />
                </div>
            )}
        </div>
    );
}
