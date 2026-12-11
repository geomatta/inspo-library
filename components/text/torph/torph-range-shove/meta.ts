import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: range shove',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'slider', 'range', 'physics', 'text', 'morph', 'haptics', 'animation'],
    features: [
        'two-thumb range with a value bubble on each thumb',
        'bubbles squash and lean apart when the thumbs meet, never overlapping',
        'a minimum gap keeps both thumbs grabbable',
        'digits morph with Torph as the values change',
        'two native range inputs underneath: keyboard, touch and screen reader work',
        'haptic tick on each change (web-haptics)',
        'holds still for reduced motion',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-accent',
        'color-accent-foreground',
        'color-border-strong',
        'radius-pill',
        'radius-round',
        'font-sans',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'web-haptics@0.0.6'],
});
