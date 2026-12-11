'use client';

import type { ReactElement } from 'react';
import { Install } from './index';

// Test data: the four package manager commands.
const COMMANDS = ['npm i torph', 'pnpm add torph', 'yarn add torph', 'bun add torph'];

export default function InstallDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[22rem] items-center justify-center rounded-panel border border-border bg-surface-raised px-6 py-10">
            <Install commands={COMMANDS} interval={1600} />
        </div>
    );
}
