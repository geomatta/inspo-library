import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: install command',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'cycle', 'command', 'monospace', 'animation'],
    features: [
        'shell prompt plus a line that morphs between package manager commands',
        'cycles every 1600 ms, interval and autoplay are props',
        'monospace type, morph timing forwarded to Torph',
        'holds on the first line for reduced motion or autoplay off',
        'real text in the DOM, prompt hidden from assistive tech',
    ],
    tokens: ['color-foreground', 'color-muted', 'font-mono', 'font-weight-regular'],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
