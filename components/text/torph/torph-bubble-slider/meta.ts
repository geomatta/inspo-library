import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: bubble slider',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'slider', 'range', 'physics', 'text', 'morph', 'haptics', 'animation'],
    features: [
        'value in a speech bubble that rides above the thumb',
        'bubble leans, stretches and swings on a spring as the thumb moves',
        'digits morph with Torph as the value changes',
        'autoplays through presets until the user takes over',
        'native range input underneath: keyboard, touch and screen reader work',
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
