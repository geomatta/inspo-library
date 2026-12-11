'use client';

import { useState, type ReactNode } from 'react';

const SIZES = [
    { label: 'Mobile 375', width: 375 },
    { label: 'Tablet 768', width: 768 },
    { label: 'Full width', width: 0 },
] as const;

export function DemoFrame({ children }: { children: ReactNode }) {
    const [width, setWidth] = useState(0);
    return (
        <div>
            <div role="group" aria-label="Preview width" className="mb-3 flex flex-wrap gap-2">
                {SIZES.map((s) => (
                    <button
                        key={s.label}
                        type="button"
                        aria-pressed={width === s.width}
                        onClick={() => setWidth(s.width)}
                        data-pill=""
                        className="min-h-11 rounded-pill px-4 text-sm"
                    >
                        {s.label}
                    </button>
                ))}
            </div>
            {/* Scrollbar hidden: morphing text briefly overflows the frame and flashed a bar. The frame still scrolls. */}
            <div className="overflow-x-auto rounded-card border border-border p-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div
                    className="mx-auto max-w-full"
                    style={width ? { width } : undefined}
                    data-demo-frame
                >
                    {children}
                </div>
            </div>
        </div>
    );
}
