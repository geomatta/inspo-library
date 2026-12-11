import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: pull to count',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'counter', 'drag', 'gesture', 'spring', 'animation'],
    features: [
        'drag the chip sideways; a rubber band limits the travel',
        'hold the pull and the number counts, faster the further you pull',
        'chip squashes and springs back to rest on release',
        'keyboard: arrows step by 1, page keys by 25',
        'haptic tick on each change (web-haptics)',
        'range from -199 to 999 with a true minus sign',
        'reduced motion removes the wobble and the spring',
    ],
    tokens: [
        'color-border',
        'color-muted',
        'color-accent',
        'color-accent-foreground',
        'color-foreground',
        'radius-pill',
        'radius-panel',
        'font-sans',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'web-haptics@0.0.6'],
});
