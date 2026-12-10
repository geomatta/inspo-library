'use client';

import { useEffect } from 'react';
import { addStatus } from '@/app/add/actions';
import { PENDING_EVENT, readPending, removePending, type PendingAdd } from '@/lib/pending-adds';
import { showToast } from '@/components/toast';
import { STAGE_TEXT } from '@/components/shelf-steps';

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
        window.location.href = `/library/${p.slug}`;
    };
};

const stuck = (p: PendingAdd) => {
    removePending(p.slug);
    showToast({
        id: p.slug,
        title: 'Stuck at the front desk',
        text: `“${p.title}” needs a librarian’s eye.`,
        action: p.pr > 0 ? { label: 'See the PR', href: `https://github.com/geomatta/inspo-library/pull/${p.pr}`, external: true } : undefined,
    });
};

export function AddWatcher() {
    useEffect(() => {
        let busy = false;
        const seen = new Map<string, string>();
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
                    if (stage === 'cataloguing' || stage === 'shelving') {
                        // One toast per link, updated in place. Only on a stage change, so a dismissed one stays gone,
                        // and not while the Add dialog is open (it shows the same steps).
                        if (seen.get(p.slug) !== stage && !document.querySelector('dialog[open]')) {
                            seen.set(p.slug, stage);
                            showToast({ id: p.slug, title: p.title, text: STAGE_TEXT[stage], stage });
                        }
                    } else if (stage === 'live') {
                        removePending(p.slug);
                        seen.delete(p.slug);
                        showToast({
                            id: p.slug,
                            title: `On the shelf: ${p.title}`,
                            text: STAGE_TEXT.live,
                            stage: 'live',
                            action: { label: 'View it', href: `/library/${p.slug}` },
                        });
                        notify(p);
                    }
                    if (stage === 'failed' || (stage !== 'live' && Date.now() - p.startedAt > GIVE_UP_MS)) {
                        seen.delete(p.slug);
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
        // Closing the Add dialog shows the toast for a link that is still on its way, at once.
        document.addEventListener('close', onVisible, true);
        return () => {
            document.removeEventListener('close', onVisible, true);
            window.clearInterval(timer);
            document.removeEventListener('visibilitychange', onVisible);
            window.removeEventListener(PENDING_EVENT, onVisible);
        };
    }, []);
    return null;
}
