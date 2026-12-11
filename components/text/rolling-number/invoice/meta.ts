import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Rolling invoice total',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'number', 'currency', 'intl', 'segmented-control', 'card', 'micro-interaction'],
    features: [
        'rolling currency total, formatted by Intl',
        'currency switch with one sliding pill',
        'symbol, grouping and decimals change with the currency (JPY has no decimals)',
        'animates on pointer, instant on keyboard',
        'real text in the DOM (screen reader layer)',
        'reduced motion fallback',
        'content through typed props',
    ],
    tokens: [
        'color-foreground',
        'color-muted',
        'color-surface',
        'color-surface-raised',
        'color-accent',
        'radius-card',
        'radius-control',
        'text-xs',
        'text-sm',
        'font-mono',
        'font-weight-regular',
        'font-weight-medium',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
