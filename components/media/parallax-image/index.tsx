'use client';

import { useEffect, type CSSProperties, type DetailedHTMLProps, type HTMLAttributes } from 'react';
import { cn } from '@/styles/utils';

/**
 * ParallaxImage: a thin React wrapper around the `img-auto-parallax` web component.
 * The library does the work (GPU depth estimation, parallax, depth of field).
 * This wrapper registers it on the client, reserves the image's space so nothing
 * shifts, and keeps a plain `<img>` for no-JS and crawlers.
 */

type ParallaxAttributes = {
    src: string;
    alt: string;
    width: number;
    height: number;
    'src-depth'?: string;
    strength?: number;
    'focus-depth'?: number;
    'focus-blur'?: number;
    'focus-blur-on'?: 'always' | 'hover';
    smoothing?: number;
    idle?: 'none' | 'sway';
    trigger?: string;
    model?: string;
};

declare module 'react' {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace JSX {
        interface IntrinsicElements {
            'img-auto-parallax': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> &
                ParallaxAttributes;
        }
    }
}

export type ParallaxImageProps = {
    src: string;
    alt: string;
    /** Intrinsic size of the photo. Reserves space (no layout shift). */
    width: number;
    height: number;
    /** Precompiled depth map. Enables the WebGL fallback on devices without WebGPU. */
    srcDepth?: string;
    /** Max displacement as a fraction of the image height, 0 to 0.3. Library default 0.05. */
    strength?: number;
    /** Nearness of the plane that stays still: 0 background, 1 foreground. Default 0.5. */
    focusDepth?: number;
    /** Depth-of-field amount, 0 to 1. Default 0 (off). */
    focusBlur?: number;
    focusBlurOn?: 'always' | 'hover';
    /** Easing time constant in ms. Default 150. */
    smoothing?: number;
    /** Motion while nobody interacts. */
    idle?: 'none' | 'sway';
    /** `auto` (default): gyro on touch devices, hover elsewhere. */
    trigger?: string;
    className?: string;
};

export function ParallaxImage({
    src,
    alt,
    width,
    height,
    srcDepth,
    strength,
    focusDepth,
    focusBlur,
    focusBlurOn,
    smoothing,
    idle,
    trigger,
    className,
}: ParallaxImageProps) {
    // Register `<img-auto-parallax>` once, on the client only (it needs `customElements`).
    useEffect(() => {
        void import('img-auto-parallax/define');
    }, []);

    const style: CSSProperties = {
        display: 'block',
        width: '100%',
        height: 'auto',
        maxWidth: width,
        aspectRatio: `${width} / ${height}`,
    };

    return (
        <img-auto-parallax
            src={src}
            alt={alt}
            width={width}
            height={height}
            src-depth={srcDepth}
            strength={strength}
            focus-depth={focusDepth}
            focus-blur={focusBlur}
            focus-blur-on={focusBlurOn}
            smoothing={smoothing}
            idle={idle}
            trigger={trigger}
            style={style}
            className={cn(className)}
        >
            <noscript>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} width={width} height={height} />
            </noscript>
        </img-auto-parallax>
    );
}
