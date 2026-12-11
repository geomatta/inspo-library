import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: numora input',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'input', 'number', 'amount', 'format', 'numora', 'animation'],
    features: [
        'real input formatted by numora (locale grouping, two decimals)',
        'digits morph as the value is formatted, caret drives the match',
        'types 1234567.89 by itself until a key press or tap takes over',
        'transparent input over a TextMorph rendering of its value',
        'underline turns to a 2 px accent line on focus',
        'respects reduced motion (full value, no typing)',
    ],
    tokens: [
        'color-foreground',
        'color-border-strong',
        'color-accent',
        'color-accent-foreground',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'numora@5.0.0'],
});
