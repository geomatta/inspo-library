import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: rating slider',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'rating', 'slider', 'range', 'spring', 'animation'],
    features: [
        'face slides along a rail; its word morphs between ratings',
        'mouth bends from sad to happy; face pops and tilts as it lands',
        'word swings to the other side when the right side runs out of rail',
        'rail dots fade out as the word passes over them',
        'native range input on top: pointer, touch and keyboard',
        'cycles by itself until you touch it',
        'haptic tick on each step (web-haptics)',
        'reduced motion stops the cycle, the pop and the transitions',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-muted',
        'color-foreground',
        'radius-pill',
        'font-sans',
        'font-weight-semibold',
        'text-base',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'web-haptics@0.0.6'],
});
