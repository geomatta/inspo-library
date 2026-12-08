'use client';

import { cn } from '@/styles/utils';

export function ThemeToggle({ className }: { className?: string }) {
    const toggle = () => {
        const dark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    };
    return (
        <button
            type="button"
            onClick={toggle}
            data-pill=""
            className={cn('inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control text-sm tablet:px-4', className)}
        >
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" className="tablet:hidden">
                <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M10 3a7 7 0 0 1 0 14Z" fill="currentColor" />
            </svg>
            <span className="sr-only tablet:not-sr-only">Toggle theme</span>
        </button>
    );
}
