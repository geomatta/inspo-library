'use client';

import type { ReactElement } from 'react';
import { Versions } from './index';

// Test data: the version numbers.
const VERSIONS = ['v1.2.3', 'v1.3.0', 'v2.0.0', 'v2.0.1'];

export default function VersionsDemo(): ReactElement {
    return (
        <div className="flex min-h-40 w-full items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Versions items={VERSIONS} />
        </div>
    );
}
