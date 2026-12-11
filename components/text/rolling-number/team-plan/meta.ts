import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Team plan (rolling number)',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'interaction', 'mobile', 'pricing', 'rolling-number', 'slider', 'currency'],
    features: [
        'seats slider drives price, seat count and extra-member counter',
        'price formatted as currency through Intl, rolled by @kitlangton/rolling-number',
        'avatar stack grows and shrinks with the seat count',
        '"/ month" suffix glides to follow the price edge',
        'animates on pointer drag only, keyboard changes jump',
        'reduced motion: no roll, no transitions',
        'real text in the DOM (library sr-only value)',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-surface',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-accent',
        'radius-panel',
        'radius-round',
        'text-xs',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
