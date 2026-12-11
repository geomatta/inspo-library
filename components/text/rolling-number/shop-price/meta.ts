import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Shop price card',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'number', 'card', 'shop', 'price', 'button', 'currency', 'rolling'],
    features: [
        'product row: art, name, detail with price, Buy button',
        'slot below for a live rolling number',
        'Buy reports pointer or keyboard so the host can skip animation for keys',
        '44 px tap target, visible focus',
        'rolling number from @kitlangton/rolling-number (used in the demo)',
        'real text in the DOM, decorative art hidden',
    ],
    tokens: [
        'color-foreground',
        'color-muted',
        'color-border',
        'color-accent',
        'color-surface-raised',
        'color-surface-sunken',
        'radius-panel',
        'radius-card',
        'radius-control',
        'text-xs',
        'text-sm',
        'font-weight-medium',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
