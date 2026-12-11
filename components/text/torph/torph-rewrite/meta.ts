import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: rewrite',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'mask', 'plugin', 'chat', 'bubble', 'animation', 'torph'],
    features: [
        'chat bubble message and tone label change every 2.4 seconds',
        'tone name uses the mask plugin: new text rises from behind its line',
        'message morphs with the default engine',
        'real text in the DOM, library keeps an accessible copy',
        'reduced motion holds the first rewrite and stops the cycle',
    ],
    tokens: [
        'color-surface-sunken',
        'color-foreground',
        'color-muted',
        'color-accent',
        'radius-panel',
        'font-weight-medium',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
