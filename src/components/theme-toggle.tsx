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
            className={cn(
                'min-h-11 rounded-control border border-border px-4 text-sm text-foreground',
                'hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-accent',
                className,
            )}
        >
            Toggle theme
        </button>
    );
}
