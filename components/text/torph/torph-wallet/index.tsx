'use client';

import { useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/styles/utils';

/**
 * Wallet: a pill button label that morphs between states, and grows an avatar in
 * when one is given. The library `torph` owns the text morph and `motion` owns the
 * avatar. This wrapper owns layout and style. Content comes in through props.
 */

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        (notify) => {
            const query = window.matchMedia(REDUCED_MOTION);
            query.addEventListener('change', notify);
            return () => query.removeEventListener('change', notify);
        },
        () => window.matchMedia(REDUCED_MOTION).matches,
        () => false,
    );
}

export type WalletProps = {
    /** The text shown in the pill. Change it and the characters morph. */
    label: string;
    /** When set, an avatar grows in before the label. Remove it and it shrinks out. */
    avatarSrc?: string;
    /** Avatar size in px. Default 20. */
    avatarSize?: number;
    /** Avatar enter and exit time in seconds. Default 0.2. */
    avatarDuration?: number;
    className?: string;
};

export function Wallet({
    label,
    avatarSrc,
    avatarSize = 20,
    avatarDuration = 0.2,
    className,
}: WalletProps): ReactElement {
    const reducedMotion = usePrefersReducedMotion();
    const transition = { duration: reducedMotion ? 0 : avatarDuration };

    return (
        <div
            className={cn(
                'inline-flex items-center gap-2 rounded-pill bg-surface-sunken px-[1.125rem] py-2.5 text-base font-medium leading-[1.25] text-foreground',
                className,
            )}
        >
            <div className="flex items-center">
                <AnimatePresence>
                    {avatarSrc ? (
                        <motion.div
                            key="avatar"
                            initial={{ opacity: 0, scale: 0.5, width: 0 }}
                            animate={{ opacity: 1, scale: 1, width: 'auto' }}
                            exit={{ opacity: 0, scale: 0.5, width: 0 }}
                            transition={transition}
                        >
                            <motion.img
                                src={avatarSrc}
                                alt=""
                                width={avatarSize}
                                height={avatarSize}
                                className="mr-2 block rounded-round"
                                style={{ width: avatarSize, height: avatarSize, maxWidth: 'none' }}
                            />
                        </motion.div>
                    ) : null}
                </AnimatePresence>
                <TextMorph>{label}</TextMorph>
            </div>
        </div>
    );
}
