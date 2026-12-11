import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Revenue card',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'number', 'card', 'currency', 'dashboard', 'metric', 'rolling'],
    features: [
        'currency amount with rolling digits (Intl formatting)',
        'colour flash when the value goes up',
        'animated prop to skip motion for keyboard or bulk changes',
        'any ISO currency and locale',
        'sr-only semantic value, aria-hidden animated layer',
        'reduced motion: no roll, no flash',
    ],
    tokens: [
        'color-foreground',
        'color-muted',
        'color-border',
        'color-accent',
        'color-surface-raised',
        'color-surface-sunken',
        'radius-panel',
        'radius-control',
        'text-xs',
        'font-weight-medium',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
