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
            className={cn('min-h-11 rounded-control px-4 text-sm', className)}
        >
            Toggle theme
        </button>
    );
}
