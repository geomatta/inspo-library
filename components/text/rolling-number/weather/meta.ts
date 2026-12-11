import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Rolling number: weather',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'number', 'text', 'temperature', 'unit', 'signed', 'animation'],
    features: [
        'signed temperature via Intl unit format (celsius, exceptZero, one decimal)',
        'plus and minus buttons change by 5 degrees',
        'colour tint follows warming or cooling',
        'click animates, keyboard activation jumps',
        'real text in the DOM (sr-only value plus aria-hidden layer)',
        'respects reduced motion (library and tint)',
    ],
    tokens: [
        'color-surface-raised',
        'color-surface-sunken',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-accent',
        'color-step-reading',
        'radius-panel',
        'radius-control',
        'text-xs',
        'text-base',
        'font-weight-medium',
        'tracking-tight',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
