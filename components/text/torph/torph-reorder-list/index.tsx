'use client';

import './torph-reorder-list.css';
import {
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type KeyboardEvent,
    type ReactElement,
} from 'react';
import { Reorder, arc } from 'motion/react';
import { TextMorph } from 'torph/react';
import { useWebHaptics } from 'web-haptics/react';
import { cn } from '@/styles/utils';

/**
 * Reorder list: draggable rows whose position number morphs as rows trade places.
 * The library `torph` owns the number morph and `motion` owns the drag. This wrapper owns
 * layout, style, the ripple timing, the idle drag mime and keyboard reordering.
 */

const REDUCED = '(prefers-reduced-motion: reduce)';

const subscribeReduced = (onChange: () => void): (() => void) => {
    const query = window.matchMedia(REDUCED);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
};

const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeReduced,
        () => window.matchMedia(REDUCED).matches,
        () => false,
    );

const RIPPLE = 0.025; // Seconds a row waits per row of distance from the one that moved
const SHUFFLE_EVERY = 2600;
/** Source idle moves as [from, to] slots. Taken modulo the list length. */
const SHUFFLES: ReadonlyArray<readonly [number, number]> = [
    [4, 0],
    [1, 3],
    [0, 2],
    [3, 1],
    [2, 4],
];

const SETTLE = { type: 'spring', stiffness: 520, damping: 34 } as const;
// Slower than SETTLE: the idle row is being carried, not sprung into place.
const CARRY = { type: 'spring', stiffness: 210, damping: 26 } as const;

const LIFT = 260; // ms the idle row is held up before it travels
const CARRIED = 700; // ms it stays up while travelling, so it sets down after it lands
const DIMMED = 0.4; // Opacity of the rows a lifted row is passing
const BOW = 16; // px the lifted row swings out

const SHADOW_UP = '0 0.75rem 1.5rem rgb(60 36 10 / 0.3)';
const SHADOW_DOWN = '0 0rem 0rem rgb(60 36 10 / 0)';

export type ReorderListProps = {
    /** Row labels, in start order. */
    items: readonly string[];
    /** Idle drag mime until the first interaction. Default true. */
    autoPlay?: boolean;
    className?: string;
};

export function ReorderList({
    items,
    autoPlay = true,
    className,
}: ReorderListProps): ReactElement {
    const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
    const [pivot, setPivot] = useState(0);
    const [dragging, setDragging] = useState(-1);
    const [carried, setCarried] = useState(-1);
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const orderRef = useRef(order);
    useEffect(() => {
        orderRef.current = order;
    }, [order]);

    // Idle, the list mimes a drag (lift, carry, drop) so the gesture reads before it is tried.
    useEffect(() => {
        if (!autoPlay || taken || reducedMotion || items.length < 2) return;
        let shuffle = 0;
        const timers: number[] = [];
        const length = items.length;

        const id = window.setInterval(() => {
            const [rawFrom, rawTo] = SHUFFLES[shuffle % SHUFFLES.length]!;
            const from = rawFrom % length;
            const to = rawTo % length;
            shuffle += 1;
            const moved = orderRef.current[from]!;
            setCarried(moved);

            timers.push(
                window.setTimeout(() => {
                    setPivot(to);
                    setOrder((current) => {
                        const next = current.slice();
                        next.splice(to, 0, next.splice(current.indexOf(moved), 1)[0]!);
                        return next;
                    });
                }, LIFT),
            );
            timers.push(window.setTimeout(() => setCarried(-1), LIFT + CARRIED));
        }, SHUFFLE_EVERY);

        return () => {
            window.clearInterval(id);
            timers.forEach(window.clearTimeout);
            setCarried(-1);
        };
    }, [autoPlay, taken, reducedMotion, items.length]);

    const move = (id: number, step: number): void => {
        setTaken(true);
        const from = order.indexOf(id);
        const to = Math.min(Math.max(from + step, 0), order.length - 1);
        if (to === from) return;
        const next = order.slice();
        next.splice(to, 0, next.splice(from, 1)[0]!);
        setPivot(to);
        setOrder(next);
        trigger('selection');
    };

    return (
        <div data-torph-reorder-list="" className={cn(className)}>
            <Reorder.Group
                axis="y"
                as="ul"
                values={order}
                onReorder={(next: number[]) => {
                    setPivot(dragging < 0 ? 0 : next.indexOf(dragging));
                    setOrder(next);
                    trigger('selection');
                }}
                data-part="list"
            >
                {order.map((id, slot) => (
                    <Reorder.Item
                        key={id}
                        value={id}
                        data-part="row"
                        tabIndex={0}
                        aria-roledescription="sortable item"
                        aria-label={`${items[id]}, position ${slot + 1} of ${order.length}`}
                        // Rows nearest the one that moved set off first, which is the ripple.
                        transition={{
                            ...(id === carried ? CARRY : SETTLE),
                            delay:
                                id === dragging || id === carried ? 0 : Math.abs(slot - pivot) * RIPPLE,
                            path: arc({ strength: 2 }),
                            opacity: { duration: 0.22, delay: 0 },
                            scale: { type: 'spring', stiffness: 420, damping: 30, delay: 0 },
                            boxShadow: { duration: 0.22, delay: 0 },
                            x: {
                                duration: 0.55,
                                ease: 'easeInOut',
                                times: [0, 0.5, 1],
                                delay: LIFT / 1000,
                            },
                        }}
                        animate={{
                            scale: id === carried ? 1.03 : 1,
                            opacity: carried < 0 || id === carried ? 1 : DIMMED,
                            boxShadow: id === carried ? SHADOW_UP : SHADOW_DOWN,
                            // `transition.path` only curves layout moves, and Reorder.Item
                            // drives the row it carries off `x`/`y`, so bow that by hand.
                            x: id === carried ? [0, BOW, 0] : 0,
                        }}
                        // Lifted, so a row still catching up passes underneath it.
                        whileDrag={{ scale: 1.03, zIndex: 2, boxShadow: SHADOW_UP }}
                        onDragStart={() => {
                            setTaken(true);
                            setDragging(id);
                        }}
                        onDragEnd={() => setDragging(-1)}
                        onKeyDown={(event: KeyboardEvent) => {
                            const step = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
                            if (!step) return;
                            event.preventDefault();
                            move(id, step);
                        }}
                    >
                        <span data-part="index">
                            <TextMorph>{`${slot + 1}`}</TextMorph>
                        </span>
                        <span data-part="label">{items[id]}</span>
                        <span data-part="grip" aria-hidden="true" />
                    </Reorder.Item>
                ))}
            </Reorder.Group>
        </div>
    );
}
