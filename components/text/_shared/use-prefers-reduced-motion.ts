'use client';

import { useEffect, useState } from 'react';

/** True while the user asks for reduced motion. Starts false so server and client markup match. */
export function usePrefersReducedMotion(): boolean {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const read = () => setReduced(media.matches);
        read();
        media.addEventListener('change', read);
        return () => media.removeEventListener('change', read);
    }, []);
    return reduced;
}
