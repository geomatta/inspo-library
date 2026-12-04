'use client';

import { useEffect, useRef, useState, type ReactElement } from 'react';
import photo from './assets/umbrellas.jpg';
import depth from './assets/umbrellas.depth.png';
import { ParallaxImage } from './index';

// Test data: the photo and its depth map. Swap in any image; the component needs only `src` and `alt`.
export default function ParallaxImageDemo(): ReactElement {
    const box = useRef<HTMLDivElement>(null);
    const [state, setState] = useState('static');

    // The library reflects its lifecycle on a `data-state` attribute.
    useEffect(() => {
        const el = box.current?.querySelector('img-auto-parallax');
        if (!el) return;
        const read = () => setState(el.getAttribute('data-state') ?? 'static');
        read();
        const mo = new MutationObserver(read);
        mo.observe(el, { attributes: true, attributeFilter: ['data-state'] });
        return () => mo.disconnect();
    }, []);

    return (
        <div ref={box} className="mx-auto flex w-full max-w-[24rem] flex-col gap-3 text-foreground">
            <ParallaxImage
                src={photo.src}
                srcDepth={depth.src}
                alt="People with umbrellas crossing a street in the rain"
                width={photo.width}
                height={photo.height}
                strength={0.105}
                focusDepth={0.87}
                focusBlur={0.4}
                focusBlurOn="hover"
                smoothing={300}
                idle="sway"
            />
            <p className="text-sm text-muted" aria-live="polite">
                Hover the image, or tilt your phone. State: {state}
            </p>
        </div>
    );
}
