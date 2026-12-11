import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: versions',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'mask', 'version', 'monospace', 'animation'],
    features: [
        'monospace version number that morphs through the torph mask plugin',
        'changing characters slide in from behind a mask, the rest stays',
        'cycle timer with a configurable interval',
        'real text in the DOM (library keeps an accessible copy)',
        'holds the first value under reduced motion',
    ],
    tokens: ['color-surface-raised', 'color-border', 'color-foreground', 'radius-panel', 'font-mono', 'font-weight-regular'],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
