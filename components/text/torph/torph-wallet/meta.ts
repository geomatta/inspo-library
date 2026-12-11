import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: wallet',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'button', 'pill', 'avatar', 'animation'],
    features: [
        'pill label morphs between states (Connect wallet, Connecting, address, name)',
        'avatar grows in and shrinks out with the label',
        'the pill resizes with the text',
        'accessible copy of the label kept by the library',
        'respects reduced motion (library and avatar)',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-border',
        'color-foreground',
        'radius-pill',
        'radius-round',
        'radius-panel',
        'text-base',
        'font-weight-medium',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'motion@12.23.12'],
});
