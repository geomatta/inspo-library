import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: filters',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'filter', 'pill', 'count', 'animation'],
    features: [
        'pill label morphs as a count changes (All Markets, Markets (1), Markets (2))',
        'the pill resizes with the text',
        'accessible copy of the label kept by the library',
        'respects reduced motion (library)',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-border',
        'color-foreground',
        'radius-pill',
        'radius-panel',
        'text-base',
        'font-weight-medium',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
