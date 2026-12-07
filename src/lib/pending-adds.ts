/**
 * Web adds that are on their way to the live site. Kept in localStorage so the "on the shelf"
 * toast still arrives after the dialog is closed, on another page, or after a reload.
 * Browser only: every function is a no-op on the server.
 */

export type PendingAdd = { pr: number; slug: string; title: string; startedAt: number };

const KEY = 'inspo:pending-adds';
export const PENDING_EVENT = 'inspo:pending-adds';

export const readPending = (): PendingAdd[] => {
    if (typeof window === 'undefined') return [];
    try {
        const list = JSON.parse(localStorage.getItem(KEY) ?? '[]');
        return Array.isArray(list) ? list : [];
    } catch {
        return [];
    }
};

const write = (list: PendingAdd[]) => {
    try {
        localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
        // Storage full or blocked: the toast is a nicety, the add itself already happened.
    }
    window.dispatchEvent(new Event(PENDING_EVENT));
};

export const addPending = (p: PendingAdd) => write([...readPending().filter((x) => x.slug !== p.slug), p]);

export const removePending = (slug: string) => write(readPending().filter((x) => x.slug !== slug));
