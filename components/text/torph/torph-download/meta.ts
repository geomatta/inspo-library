import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: download',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'odometer', 'progress', 'button', 'animation'],
    features: [
        'label morphs Download, 0%...100%, Downloaded with the odometer plugin',
        'progress percentage rolls digit by digit',
        'thin progress track that fills in step and empties instantly',
        'loops by itself; timing is set through props',
        'progress track is a real progressbar with a value',
        'reduced motion holds the idle label and stops the loop',
    ],
    tokens: [
        'color-surface-sunken',
        'color-border',
        'color-foreground',
        'radius-pill',
        'font-sans',
        'font-weight-medium',
        'text-base',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
