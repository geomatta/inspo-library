'use client';

import { useEffect } from 'react';
import { addStatus } from '@/app/add/actions';
import { PENDING_EVENT, readPending, removePending, type PendingAdd } from '@/lib/pending-adds';
import { showToast } from '@/components/toast';

/**
 * Follows web adds until they are live, on any page: polls every 15 s while the tab is visible,
 * and at once when the tab comes back. Live → "On the shelf" toast and a browser notification.
 * Closed PR or 30 minutes without going live → "Stuck at the front desk" toast.
 */

const POLL_MS = 15_000;
const GIVE_UP_MS = 30 * 60_000;
export const STAGE_EVENT = 'inspo:add-stage';

const notify = (p: PendingAdd) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const n = new Notification(`Inspo: ${p.title} is on the shelf`, {
        body: 'Catalogued, stamped and ready to browse.',
        tag: `inspo-${p.slug}`,
    });
    n.onclick = () => {
        window.focus();
        // Full load on purpose: the browser scrolls to the card and :target highlights it.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.href = `/library#${p.slug}`;
    };
};

const stuck = (p: PendingAdd) => {
    removePending(p.slug);
    showToast({
        title: 'Stuck at the front desk',
        text: `“${p.title}” needs a librarian’s eye.`,
        action: p.pr > 0 ? { label: 'See the PR', href: `https://github.com/geomatta/inspo-library/pull/${p.pr}`, external: true } : undefined,
    });
};

export function AddWatcher() {
    useEffect(() => {
        let busy = false;
        const check = async () => {
            if (busy || document.visibilityState !== 'visible') return;
            const list = readPending();
            if (!list.length) return;
            busy = true;
            try {
                for (const p of list) {
                    const { stage } = await addStatus({ pr: p.pr, slug: p.slug, startedAt: p.startedAt });
                    // The chat listens to show the current step while the dialog is open.
                    window.dispatchEvent(new CustomEvent(STAGE_EVENT, { detail: { slug: p.slug, stage } }));
                    if (stage === 'live') {
                        removePending(p.slug);
                        showToast({
                            title: `On the shelf: ${p.title}`,
                            text: 'Catalogued, stamped and ready to browse.',
                            action: { label: 'View it', href: `/library#${p.slug}` },
                        });
                        notify(p);
                    } else if (stage === 'failed' || Date.now() - p.startedAt > GIVE_UP_MS) {
                        stuck(p);
                    }
                }
            } catch {
                // Network hiccup: the next tick tries again.
            } finally {
                busy = false;
            }
        };
        void check();
        const timer = window.setInterval(check, POLL_MS);
        const onVisible = () => void check();
        document.addEventListener('visibilitychange', onVisible);
        window.addEventListener(PENDING_EVENT, onVisible);
        return () => {
            window.clearInterval(timer);
            document.removeEventListener('visibilitychange', onVisible);
            window.removeEventListener(PENDING_EVENT, onVisible);
        };
    }, []);
    return null;
}
