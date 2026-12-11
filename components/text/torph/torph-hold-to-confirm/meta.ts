import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: hold to confirm',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'button', 'gesture', 'hold', 'haptics', 'confirm', 'animation'],
    features: [
        'press and hold button with a growing fill',
        'label morphs through steps by progress (Hold to Delete, Holding to Delete, Deleting, Deleted)',
        'letting go early drains the fill',
        'finished state rests, then offers itself again',
        'pointer events and keyboard (Space or Enter) support',
        'haptic tick on each label step (web-haptics)',
        'demo auto hold until the user touches it',
        'holds still under reduced motion (no auto hold, no press scale)',
    ],
    tokens: [
        'color-surface-raised',
        'color-surface-sunken',
        'color-border',
        'color-foreground',
        'color-accent',
        'color-danger',
        'radius-panel',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'web-haptics@0.0.6'],
});
