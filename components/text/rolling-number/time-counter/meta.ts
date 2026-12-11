import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Time counter',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'number', 'counter', 'timer', 'typography', 'hero', 'rolling'],
    features: [
        'live elapsed time in milliseconds with rolling digits',
        'uses the real @kitlangton/rolling-number library',
        'tabular, lining digits, muted unit',
        'role timer, aria-live off, sr-only label plus text value',
        'pauses while the tab is hidden',
        'fluid size, no layout shift',
        'reduced motion shows plain text',
    ],
    tokens: ['color-foreground', 'color-muted', 'color-border', 'color-surface-raised', 'radius-panel'],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
