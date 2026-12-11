import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: greetings',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'rtl', 'multilingual', 'pill', 'animation'],
    features: [
        'pill that morphs between greetings in seven scripts',
        'left to right and right to left words, direction read per word',
        'cycle timer with a configurable interval',
        'real text in the DOM (library keeps an accessible copy)',
        'holds the first word under reduced motion',
    ],
    tokens: [
        'color-surface-raised',
        'color-surface-sunken',
        'color-border',
        'color-foreground',
        'radius-panel',
        'radius-pill',
        'text-base',
        'font-weight-medium',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
