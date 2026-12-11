import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: copy button',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'blur', 'button', 'copy', 'label', 'animation'],
    features: [
        'label blurs from "Copy" to "Copied" and back every 2 seconds',
        'uses the torph blur plugin',
        'click copies optional text and shows "Copied", then resets',
        'real button, 44 px minimum target, visible focus',
        'real text in the DOM (library keeps an accessible copy)',
        'respects reduced motion (no auto cycle, library handles the morph)',
    ],
    tokens: [
        'color-surface-raised',
        'color-surface-sunken',
        'color-border',
        'color-foreground',
        'color-accent',
        'radius-panel',
        'font-weight-medium',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
