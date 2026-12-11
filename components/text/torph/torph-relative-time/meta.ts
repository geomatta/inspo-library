import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: relative time',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'time', 'relative-time', 'label', 'animation'],
    features: [
        'static label plus a morphing relative time',
        'shared letters stay in place, only the figure and plural change',
        'cycle timer with a configurable interval',
        'real text in the DOM (library keeps an accessible copy)',
        'holds the first value under reduced motion',
    ],
    tokens: ['color-surface-raised', 'color-border', 'color-foreground', 'radius-panel', 'font-weight-semibold'],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
