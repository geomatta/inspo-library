'use client';

import { useSyncExternalStore } from 'react';
import { cn } from '@/styles/utils';

const isDark = () => document.documentElement.classList.contains('dark');
const subscribe = (notify: () => void) => {
    const watcher = new MutationObserver(notify);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => watcher.disconnect();
};

/** A banker's lamp: lit in the dark theme, off in the light one. The choice is kept in a cookie. */
export function ThemeToggle({ className }: { className?: string }) {
    const dark = useSyncExternalStore(subscribe, isDark, () => false);
    const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
        const next = document.documentElement.classList.toggle('dark');
        document.cookie = `theme=${next ? 'dark' : 'light'}; max-age=31536000; path=/; SameSite=Lax`;
        const lamp = e.currentTarget;
        lamp.dataset.tug = '';
        window.setTimeout(() => delete lamp.dataset.tug, 340);
    };
    return (
        <button
            type="button"
            role="switch"
            aria-checked={dark}
            onClick={toggle}
            data-lamp=""
            data-pill=""
            title={dark ? 'Lamp on: dark theme' : 'Lamp off: light theme'}
            className={cn('inline-flex size-11 items-center justify-center rounded-control', className)}
        >
            <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true">
                <defs>
                    <radialGradient id="lamp-glow" cx="50%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#ffd37a" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#f0a73a" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <g data-lamp-light="">
                    <path d="M11 18 L32 18 L37 36 L6 36 Z" fill="url(#lamp-glow)" />
                    <ellipse cx="21" cy="18" rx="9" ry="1.8" fill="#ffe3a6" />
                </g>
                <rect x="9" y="34" width="16" height="3" rx="1.5" fill="var(--lamp-brass)" />
                <path d="M17 34 V23 L26 12" fill="none" stroke="var(--lamp-brass)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path data-lamp-shade="" d="M10 18 C10 11 16 8 22 8 C28 8 32 11 32 18 Z" />
                <path d="M14 11.5 C16 10 19 9.4 22 9.4" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" strokeLinecap="round" />
                <g data-lamp-chain="">
                    <path d="M13 18 V25" stroke="var(--lamp-brass)" strokeWidth="1" />
                    <circle cx="13" cy="26.2" r="1.5" fill="var(--lamp-brass)" />
                </g>
            </svg>
            <span className="sr-only">Dark theme</span>
        </button>
    );
}
