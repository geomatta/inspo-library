'use client';

import type { ReactElement } from 'react';
import { Greetings } from './index';

// Test data: the words. Left to right and right to left, joined scripts and none.
const GREETINGS = ['Hello', 'Bonjour', 'مرحبا', 'Привет', 'שלום', 'こんにちは', 'नमस्ते'];

export default function GreetingsDemo(): ReactElement {
    return (
        <div className="flex min-h-40 w-full items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Greetings items={GREETINGS} />
        </div>
    );
}
