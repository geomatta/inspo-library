import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Rolling number: event stream',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'number', 'text', 'bigint', 'counter', 'animation'],
    features: [
        'BigInt id with no precision loss',
        'previous and next buttons roll the digits',
        'click animates, keyboard activation jumps',
        'real text in the DOM (sr-only value plus aria-hidden layer)',
        'respects reduced motion (library)',
    ],
    tokens: [
        'color-surface-raised',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-accent',
        'radius-panel',
        'radius-control',
        'text-xs',
        'font-weight-medium',
        'tracking-tight',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
