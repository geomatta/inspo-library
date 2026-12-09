'use client';

import { useSyncExternalStore } from 'react';
import { PALETTES } from '@/lib/palettes';

const read = () => document.documentElement.dataset.palette ?? '';
const subscribe = (notify: () => void) => {
    const watcher = new MutationObserver(notify);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-palette'] });
    return () => watcher.disconnect();
};

/** Review aid: switches the palette on <html>. Shown only in development. */
export function PaletteSwitcher() {
    const id = useSyncExternalStore(subscribe, read, () => '');
    const pick = (next: string) => {
        if (next) document.documentElement.dataset.palette = next;
        else delete document.documentElement.dataset.palette;
        localStorage.setItem('palette', next);
    };
    return (
        <label className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-control border border-border-strong bg-surface-raised px-3 py-2 text-sm shadow-card">
            <span className="text-muted">Palette</span>
            <select
                value={id}
                onChange={(e) => pick(e.target.value)}
                className="min-h-11 min-w-0 rounded-control bg-surface px-2"
            >
                {PALETTES.map((p) => (
                    <option key={p.id} value={p.id}>
                        {p.label}
                    </option>
                ))}
            </select>
        </label>
    );
}
