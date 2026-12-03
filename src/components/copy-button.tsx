'use client';

import { useState } from 'react';

export function CopyButton({ text, label }: { text: string; label: string }) {
    const [done, setDone] = useState(false);
    return (
        <button
            type="button"
            onClick={async () => {
                await navigator.clipboard.writeText(text);
                setDone(true);
                setTimeout(() => setDone(false), 1500);
            }}
            data-pill=""
            className="min-h-11 rounded-pill px-4 text-sm"
        >
            {done ? 'Copied' : label}
            <span className="sr-only">{done ? '' : ` to clipboard`}</span>
        </button>
    );
}
