import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Likes (rolling number)',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'interaction', 'mobile', 'counter', 'rolling-number', 'press-and-hold', 'micro-interaction'],
    features: [
        'tap to like, hold 900 ms for a SUPER LIKE of 200 to 500',
        'heart shakes and grows while charging, springs back on release',
        'count rolls with the real @kitlangton/rolling-number library',
        'pointer capture, keyboard (Space to hold, Escape to cancel)',
        'cancels on blur, pointer leaving, tab hidden',
        'reduced motion: no shake, no roll',
        'real text in the DOM (library sr-only value)',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-accent',
        'color-danger',
        'radius-panel',
        'radius-round',
        'text-xs',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
