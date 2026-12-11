import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: slosh gauge',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'gauge', 'liquid', 'spring', 'slider', 'drag', 'animation'],
    features: [
        'percentage morphs with Torph as the level changes',
        'liquid level springs to the target and the surface rings',
        'digits under the liquid switch colour through a clipped second copy',
        'drag or tap the tank to set the level (pointer events)',
        'slider role with arrows, Page keys, Home and End',
        'fills itself until the user takes over, holds still under reduced motion',
    ],
    tokens: [
        'color-surface',
        'color-surface-sunken',
        'color-border',
        'color-foreground',
        'color-accent',
        'color-accent-foreground',
        'font-sans',
        'radius-panel',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
