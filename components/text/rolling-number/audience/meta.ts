import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Audience (rolling number)',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'interaction', 'mobile', 'counter', 'rolling-number', 'analytics', 'bar-chart'],
    features: [
        'one button jumps a counter from 23 to 5,823,823 and back',
        'digits grow from 2 to 7 places and roll with @kitlangton/rolling-number',
        'activity bars rise with a small stagger',
        'click animates, keyboard activation jumps',
        'reduced motion: no roll, no bar transition',
        'real text in the DOM (library sr-only value)',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-accent',
        'radius-panel',
        'radius-control',
        'text-xs',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
