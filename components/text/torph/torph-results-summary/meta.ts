import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: results summary',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'spring', 'animation', 'torph'],
    features: [
        'sentence morphs in place: only the changed figures move',
        'spring easing copied from the source (stiffness 150, damping 19, mass 1.2)',
        'auto cycle through four states every 2 seconds',
        'real text in the DOM, library keeps an accessible copy',
        'reduced motion holds the first state and stops the cycle',
    ],
    tokens: ['color-foreground', 'font-weight-semibold'],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
