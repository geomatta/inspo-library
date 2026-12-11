import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: delta',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'percentage', 'badge', 'trend', 'animation'],
    features: [
        'signed percentage badge (+2.4%, -0.8%, +11.2%, 0.0%, -13.6%)',
        'trend plugin flashes changed characters as the figure rises or falls',
        'spring easing copied from the source (stiffness 150, damping 19, mass 1.2)',
        'minus sign is U+2212, as wide as the plus',
        'accessible copy of the value kept by the library',
        'respects reduced motion (library)',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-border',
        'color-foreground',
        'radius-pill',
        'radius-panel',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
