import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: spin dial',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'dial', 'knob', 'physics', 'gesture', 'text', 'morph', 'haptics', 'animation'],
    features: [
        'round dial with a ring of ticks, turned by pointer or flicked',
        'friction coasting, bounce at the ends, homing to a notch',
        'value morphs with Torph, spring easing passed through as a prop',
        'slider role with arrow and page key support',
        'haptic tick per notch while slow enough to feel (web-haptics)',
        'one intro flick on mount, off for reduced motion',
    ],
    tokens: [
        'color-surface-sunken',
        'color-border',
        'color-muted',
        'color-accent',
        'color-foreground',
        'radius-round',
        'font-sans',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'web-haptics@0.0.6'],
});
