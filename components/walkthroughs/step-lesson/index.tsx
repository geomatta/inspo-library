'use client';

import {
    useEffect,
    useId,
    useRef,
    useState,
    useSyncExternalStore,
    type CSSProperties,
    type KeyboardEvent,
    type ReactNode,
} from 'react';

import { cn } from '@/styles/utils';
import './step-lesson.css';

/* Icons: Phosphor Icons (MIT, https://phosphoricons.com), regular weight, 256 grid. */
const ICON_PATHS = {
    'arrow-counter-clockwise':
        'M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z',
    'arrow-left':
        'M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z',
    'arrow-right':
        'M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z',
    'chart-bar':
        'M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z',
    check: 'M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z',
    clock: 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z',
    'download-simple':
        'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z',
    globe: 'M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z',
    'hard-drives':
        'M208,136H48a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm0,64H48V152H208v48Zm0-160H48A16,16,0,0,0,32,56v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40Zm0,64H48V56H208v48ZM192,80a12,12,0,1,1-12-12A12,12,0,0,1,192,80Zm0,96a12,12,0,1,1-12-12A12,12,0,0,1,192,176Z',
    keyboard:
        'M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z',
    lightbulb:
        'M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z',
    'list-numbers':
        'M224,128a8,8,0,0,1-8,8H104a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM104,72H216a8,8,0,0,0,0-16H104a8,8,0,0,0,0,16ZM216,184H104a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM43.58,55.16,48,52.94V104a8,8,0,0,0,16,0V40a8,8,0,0,0-11.58-7.16l-16,8a8,8,0,0,0,7.16,14.32ZM79.77,156.72a23.73,23.73,0,0,0-9.6-15.95,24.86,24.86,0,0,0-34.11,4.7,23.63,23.63,0,0,0-3.57,6.46,8,8,0,1,0,15,5.47,7.84,7.84,0,0,1,1.18-2.13,8.76,8.76,0,0,1,12-1.59A7.91,7.91,0,0,1,63.93,159a7.64,7.64,0,0,1-1.57,5.78,1,1,0,0,0-.08.11L33.59,203.21A8,8,0,0,0,40,216H72a8,8,0,0,0,0-16H56l19.08-25.53A23.47,23.47,0,0,0,79.77,156.72Z',
    pause: 'M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z',
    play: 'M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z',
    plugs: 'M149.66,138.34a8,8,0,0,0-11.32,0L120,156.69,99.31,136l18.35-18.34a8,8,0,0,0-11.32-11.32L88,124.69,69.66,106.34a8,8,0,0,0-11.32,11.32L64.69,124,41.37,147.31a32,32,0,0,0,0,45.26l5.38,5.37-28.41,28.4a8,8,0,0,0,11.32,11.32l28.4-28.41,5.37,5.38a32,32,0,0,0,45.26,0L132,191.31l6.34,6.35a8,8,0,0,0,11.32-11.32L131.31,168l18.35-18.34A8,8,0,0,0,149.66,138.34Zm-52.29,65a16,16,0,0,1-22.62,0L52.69,181.25a16,16,0,0,1,0-22.62L76,135.31,120.69,180Zm140.29-185a8,8,0,0,0-11.32,0l-28.4,28.41-5.37-5.38a32.05,32.05,0,0,0-45.26,0L124,64.69l-6.34-6.35a8,8,0,0,0-11.32,11.32l80,80a8,8,0,0,0,11.32-11.32L191.31,132l23.32-23.31a32,32,0,0,0,0-45.26l-5.38-5.37,28.41-28.4A8,8,0,0,0,237.66,18.34Zm-34.35,79L180,120.69,135.31,76l23.32-23.31a16,16,0,0,1,22.62,0l22.06,22A16,16,0,0,1,203.31,97.37Z',
    sparkle:
        'M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z',
    timer: 'M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z',
} as const;

export type StepLessonIconName = keyof typeof ICON_PATHS;

export const StepLessonIcon = ({
    name,
    size = 16,
    className,
}: {
    name: StepLessonIconName;
    size?: number;
    className?: string;
}) => (
    <svg
        aria-hidden="true"
        viewBox="0 0 256 256"
        width={size}
        height={size}
        fill="currentColor"
        className={cn('shrink-0', className)}
    >
        <path d={ICON_PATHS[name]} />
    </svg>
);

export type StepLessonChange = {
    /** add (+), mod (~) or del (-). */
    kind: 'add' | 'mod' | 'del';
    text: ReactNode;
};

export type StepLessonStep = {
    /** Stable id: used for the URL hash and the DOM id. Keep it URL safe. */
    id: string;
    /** Title: panel heading and the Next button hint. */
    title: string;
    /** Short rail label. Falls back to `title`. */
    railLabel?: string;
    /** Small badge in the panel header, for example PROBLEM or TECHNIQUE. */
    label: string;
    /** Explanation. Plain, factual HTML: it stays in the DOM for crawlers. */
    body: ReactNode;
    /** Optional "Key idea" callout text. */
    keyIdea?: ReactNode;
    /** Optional second callout, for example "Good to know" or "Coming up". */
    note?: { title: string; body: ReactNode; variant?: 'tip' | 'next' };
    /** Optional "What changed" list. */
    changes?: ReadonlyArray<StepLessonChange>;
    /** Plain text used by the JSON-LD HowToStep. Falls back to the title. */
    text?: string;
};

export type StepLessonStageContext = { playing: boolean };

export type StepLessonChip = string | { label: string; icon?: ReactNode };
export type StepLessonGoal = string | { text: string; from?: number };

export type StepLessonProps = {
    steps: ReadonlyArray<StepLessonStep>;
    title: string;
    description?: string;
    /** Small line above the title, for example a breadcrumb. */
    eyebrow?: string;
    /** Chips next to the title, for example ['5 min', 'Beginner']. */
    meta?: ReadonlyArray<StepLessonChip>;
    /** "You'll learn" checklist. An item with `from` is ticked once that step index is reached. */
    learn?: ReadonlyArray<StepLessonGoal>;
    /** Render prop for the animated stage. Remounted on replay. */
    stage: (stepIndex: number, context: StepLessonStageContext) => ReactNode;
    /** Accessible name of the stage group. */
    stageLabel?: string;
    /** Uncontrolled start step (index). */
    defaultStep?: number;
    /** Controlled step (index). Pair with `onStepChange`. */
    step?: number;
    onStepChange?: (index: number) => void;
    /** Reflect `#<step id>` in the URL (replaceState, SSR-safe). */
    syncHash?: boolean;
    /** Auto-advance steps while playing. Off by default. */
    autoPlay?: boolean;
    /** Milliseconds per step when `autoPlay` is on. */
    autoPlayInterval?: number;
    /** Emit a schema.org HowTo JSON-LD script. */
    jsonLd?: boolean;
    /** Level of the title heading. Step headings use the next level. */
    headingLevel?: 1 | 2 | 3;
    /** Show "N steps" as the last chip. Default true. */
    showStepCount?: boolean;
    /** Prefix for the DOM ids of the step sections. Default `step-`. */
    idPrefix?: string;
    className?: string;
};

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4';

/* Hash store: lets `syncHash` read the URL without an effect. */
const hashListeners = new Set<() => void>();
const subscribeHash = (callback: () => void) => {
    hashListeners.add(callback);
    window.addEventListener('hashchange', callback);
    return () => {
        hashListeners.delete(callback);
        window.removeEventListener('hashchange', callback);
    };
};
const getHash = () => window.location.hash.slice(1);
const getServerHash = () => '';

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

const COMPONENT_CSS = `
@keyframes step-lesson-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:no-preference){[data-step-lesson-enter]{animation:step-lesson-in var(--step-lesson-duration,240ms) var(--step-lesson-ease,var(--ease-out-soft,cubic-bezier(.22,1,.36,1))) both}}
`;

const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const buttonBase =
    'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control border border-border bg-surface px-3 text-sm font-medium text-foreground';

const eyebrowClass = 'font-mono text-sm font-semibold tracking-tight text-foreground uppercase';

const Kbd = ({ children }: { children: ReactNode }) => (
    <kbd className="min-w-6 rounded-control border border-border bg-surface px-1.5 text-center font-mono text-sm text-foreground">
        {children}
    </kbd>
);

const Callout = ({
    title,
    icon,
    variant,
    children,
}: {
    title: string;
    icon?: StepLessonIconName;
    variant: 'insight' | 'tip' | 'next';
    children: ReactNode;
}) => (
    <aside
        data-step-lesson-callout={variant}
        className={cn(
            'flex gap-3 rounded-control border border-border p-3',
            variant === 'tip' ? 'bg-accent/10' : 'bg-surface-raised',
        )}
    >
        {icon && (
            <span
                className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-control border border-border text-foreground',
                    variant === 'tip' ? 'bg-accent/20' : 'bg-surface',
                )}
            >
                <StepLessonIcon name={icon} size={16} />
            </span>
        )}
        <div className="min-w-0">
            <p className="font-mono text-sm font-semibold tracking-tight text-muted uppercase">
                {title}
            </p>
            <div className="mt-1 text-sm text-foreground">{children}</div>
        </div>
    </aside>
);

const CHANGE_MARK = { add: '+', mod: '~', del: '−' } as const;
const CHANGE_SPOKEN = { add: 'Added: ', mod: 'Changed: ', del: 'Removed: ' } as const;

export const StepLesson = ({
    steps,
    title,
    description,
    eyebrow,
    meta,
    learn,
    stage,
    stageLabel,
    defaultStep = 0,
    step: controlledStep,
    onStepChange,
    syncHash = false,
    autoPlay = false,
    autoPlayInterval = 6000,
    jsonLd = false,
    headingLevel = 2,
    showStepCount = true,
    idPrefix = 'step-',
    className,
}: StepLessonProps) => {
    const baseId = useId();
    const last = steps.length - 1;
    const [picked, setPicked] = useState<number | null>(null);
    const [playing, setPlaying] = useState(true);
    const [replayKey, setReplayKey] = useState(0);
    const railRef = useRef<HTMLElement>(null);
    const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const hash = useSyncExternalStore(
        subscribeHash,
        syncHash ? getHash : getServerHash,
        getServerHash,
    );
    const hashIndex = syncHash ? steps.findIndex((s) => s.id === hash) : -1;
    const current = clamp(
        controlledStep ?? (hashIndex >= 0 ? hashIndex : (picked ?? defaultStep)),
        last,
    );
    const next = steps[current + 1];

    const go = (index: number) => {
        const target = clamp(index, last);
        if (target === current) return;
        if (controlledStep === undefined) setPicked(target);
        if (syncHash) {
            window.history.replaceState(null, '', `#${steps[target].id}`);
            hashListeners.forEach((listener) => listener());
        }
        onStepChange?.(target);
    };

    const replay = () => {
        setReplayKey((key) => key + 1);
        setPlaying(true);
    };

    /* Keep the current rail button visible by scrolling the rail only. */
    useEffect(() => {
        const rail = railRef.current;
        const node = buttonRefs.current[current];
        if (!rail || !node) return;
        const left = node.offsetLeft - (rail.clientWidth - node.offsetWidth) / 2;
        rail.scrollTo({ left: Math.max(left, 0) });
    }, [current]);

    /* Optional auto advance, stops on the last step. */
    useEffect(() => {
        if (!autoPlay || !playing || current >= last) return;
        const timer = window.setTimeout(() => {
            if (controlledStep === undefined) setPicked(current + 1);
            if (syncHash) {
                window.history.replaceState(null, '', `#${steps[current + 1].id}`);
                hashListeners.forEach((listener) => listener());
            }
            onStepChange?.(current + 1);
        }, autoPlayInterval);
        return () => window.clearTimeout(timer);
    }, [
        autoPlay,
        playing,
        current,
        last,
        autoPlayInterval,
        controlledStep,
        syncHash,
        steps,
        onStepChange,
    ]);

    const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
        if (event.defaultPrevented) return;
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const target = event.target as HTMLElement;
        if (target.closest('input,textarea,select,[contenteditable="true"]')) return;
        switch (event.key) {
            case 'ArrowRight':
                event.preventDefault();
                go(current + 1);
                break;
            case 'ArrowLeft':
                event.preventDefault();
                go(current - 1);
                break;
            case 'r':
            case 'R':
                event.preventDefault();
                replay();
                break;
            case ' ':
                /* Space keeps its native job on buttons and links. */
                if (target.closest('button,a,summary')) return;
                event.preventDefault();
                setPlaying((value) => !value);
                break;
            default:
        }
    };

    const Title = `h${headingLevel}` as HeadingTag;
    const StepHeading = `h${headingLevel + 1}` as HeadingTag;
    const chips: StepLessonChip[] = [
        ...(meta ?? []),
        ...(showStepCount
            ? [
                  {
                      label: `${steps.length} steps`,
                      icon: <StepLessonIcon name="list-numbers" size={14} />,
                  },
              ]
            : []),
    ];

    const ld = jsonLd
        ? JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'HowTo',
              name: title,
              ...(description ? { description } : {}),
              step: steps.map((s, i) => ({
                  '@type': 'HowToStep',
                  position: i + 1,
                  name: s.title,
                  text: s.text ?? s.title,
              })),
          }).replace(/</g, '\\u003c')
        : null;

    return (
        <section
            data-step-lesson=""
            aria-label={title}
            tabIndex={0}
            onKeyDown={onKeyDown}
            className={cn(
                'flex flex-col gap-4 rounded-card font-mono text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
                className,
            )}
            style={{ '--step-lesson-duration': '240ms', '--n': steps.length } as CSSProperties}
        >
            <style>{COMPONENT_CSS}</style>
            {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />}

            <header className="flex flex-col gap-2">
                {eyebrow && <p className="text-sm text-muted">{eyebrow}</p>}
                <div className="flex flex-col gap-3 @min-[64rem]:flex-row @min-[64rem]:items-center @min-[64rem]:justify-between">
                    <Title className="text-xl font-semibold tracking-tight @min-[64rem]:text-2xl">
                        {title}
                    </Title>
                    {chips.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                            {chips.map((chip) => {
                                const { label, icon } =
                                    typeof chip === 'string'
                                        ? { label: chip, icon: undefined }
                                        : chip;
                                return (
                                    <li
                                        key={label}
                                        className="inline-flex items-center gap-1.5 rounded-pill border border-border bg-surface-raised px-3 py-1 text-sm font-medium text-foreground"
                                    >
                                        {icon}
                                        {label}
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
                {description && <p className="text-sm text-muted">{description}</p>}
            </header>

            <div className="flex flex-col gap-4 @min-[64rem]:flex-row @min-[64rem]:items-start">
                <div className="flex min-w-0 flex-col gap-4 @min-[64rem]:flex-1">
                    {/* Stage */}
                    <div
                        role="group"
                        aria-label={stageLabel ?? `${title}: diagram`}
                        data-step-lesson-stage=""
                        className="relative flex flex-col overflow-hidden rounded-card border border-border bg-surface-raised shadow-card"
                    >
                        <div className="order-first flex justify-end gap-2 p-2 @min-[64rem]:absolute @min-[64rem]:top-3 @min-[64rem]:right-3 @min-[64rem]:z-10 @min-[64rem]:p-0">
                            <button
                                type="button"
                                onClick={replay}
                                className={cn(buttonBase, focusRing)}
                            >
                                <StepLessonIcon name="arrow-counter-clockwise" />
                                Replay
                            </button>
                            <button
                                type="button"
                                onClick={() => setPlaying((value) => !value)}
                                aria-pressed={!playing}
                                className={cn(buttonBase, !playing && 'bg-accent/10', focusRing)}
                            >
                                <StepLessonIcon name={playing ? 'pause' : 'play'} />
                                {playing ? 'Pause' : 'Play'}
                            </button>
                        </div>
                        <div key={replayKey} className="flex min-h-0 flex-1 flex-col">
                            {stage(current, { playing })}
                        </div>
                    </div>

                    {/* Step rail */}
                    <div className="rounded-card border border-border bg-surface px-4 py-3">
                        <div className="flex items-baseline justify-between gap-3">
                            <p className={eyebrowClass}>In this lesson</p>
                            <p className="text-sm text-muted">
                                Step {current + 1} of {steps.length}
                            </p>
                        </div>
                        <nav
                            ref={railRef}
                            aria-label="Lesson steps"
                            className="mt-2 overflow-x-auto overscroll-x-contain"
                        >
                            <div className="relative min-w-[calc(var(--n)*5.5rem)] @min-[64rem]:min-w-0">
                                <span
                                    aria-hidden="true"
                                    className="absolute top-3.5 right-[calc(50%/var(--n))] left-[calc(50%/var(--n))] h-px bg-border"
                                />
                                <span
                                    aria-hidden="true"
                                    className="absolute top-3.5 right-[calc(50%/var(--n))] left-[calc(50%/var(--n))] h-0.5 origin-left -translate-y-px bg-foreground motion-safe:transition-transform motion-safe:duration-300"
                                    style={{
                                        transform: `translateY(-1px) scaleX(${last > 0 ? current / last : 0})`,
                                    }}
                                />
                                <ol className="relative grid grid-cols-[repeat(var(--n),minmax(0,1fr))]">
                                    {steps.map((s, i) => {
                                        const isCurrent = i === current;
                                        const isDone = i < current;
                                        return (
                                            <li key={s.id} className="flex justify-center">
                                                <button
                                                    ref={(node) => {
                                                        buttonRefs.current[i] = node;
                                                    }}
                                                    type="button"
                                                    onClick={() => go(i)}
                                                    aria-current={isCurrent ? 'step' : undefined}
                                                    aria-label={`Step ${i + 1}: ${s.title}`}
                                                    className={cn(
                                                        'flex min-h-11 w-full min-w-11 flex-col items-center gap-1 rounded-control px-0.5 pb-1',
                                                        focusRing,
                                                    )}
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className={cn(
                                                            'grid size-7 place-items-center rounded-pill border text-sm font-semibold motion-safe:transition-transform',
                                                            isCurrent &&
                                                                'scale-110 border-2 border-accent bg-accent text-accent-foreground shadow-card',
                                                            isDone &&
                                                                'border-foreground bg-surface-raised text-foreground',
                                                            !isCurrent &&
                                                                !isDone &&
                                                                'border-border bg-surface text-muted',
                                                        )}
                                                    >
                                                        {i + 1}
                                                    </span>
                                                    <span
                                                        aria-hidden="true"
                                                        className={cn(
                                                            'text-center text-sm',
                                                            isCurrent
                                                                ? 'font-semibold text-foreground'
                                                                : isDone
                                                                  ? 'text-foreground'
                                                                  : 'text-muted',
                                                        )}
                                                    >
                                                        {s.railLabel ?? s.title}
                                                    </span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ol>
                            </div>
                        </nav>
                    </div>
                </div>

                {/* Explanation column */}
                <div className="flex min-w-0 flex-col gap-3 @min-[64rem]:w-80 @min-[64rem]:shrink-0 @min-[90rem]:w-88">
                    <div
                        aria-live="polite"
                        aria-atomic="true"
                        className="grid rounded-card border border-border bg-surface p-4"
                    >
                        {steps.map((s, i) => {
                            const isActive = i === current;
                            return (
                                <article
                                    key={s.id}
                                    id={`${idPrefix}${s.id}`}
                                    aria-labelledby={`${baseId}-${s.id}`}
                                    aria-hidden={isActive ? undefined : true}
                                    inert={!isActive}
                                    data-step-lesson-enter={isActive ? '' : undefined}
                                    className={cn(
                                        'col-start-1 row-start-1 flex flex-col gap-3',
                                        !isActive && 'invisible',
                                    )}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <p className={eyebrowClass}>
                                            Step {i + 1} / {steps.length}
                                        </p>
                                        <p className="rounded-pill border border-border bg-accent/10 px-2.5 py-0.5 font-mono text-sm font-semibold tracking-tight text-foreground uppercase">
                                            {s.label}
                                        </p>
                                    </div>
                                    <StepHeading
                                        id={`${baseId}-${s.id}`}
                                        className="text-lg font-semibold tracking-tight"
                                    >
                                        {s.title}
                                    </StepHeading>
                                    <div className="flex flex-col gap-3 text-sm text-foreground">
                                        {s.body}
                                    </div>
                                    {s.keyIdea && (
                                        <Callout title="Key idea" icon="sparkle" variant="insight">
                                            {s.keyIdea}
                                        </Callout>
                                    )}
                                    {s.note && (
                                        <Callout
                                            title={s.note.title}
                                            icon={
                                                s.note.variant === 'next' ? undefined : 'lightbulb'
                                            }
                                            variant={s.note.variant ?? 'tip'}
                                        >
                                            {s.note.body}
                                        </Callout>
                                    )}
                                    {s.changes && s.changes.length > 0 && (
                                        <div>
                                            <p className="font-mono text-sm font-semibold tracking-tight text-muted uppercase">
                                                What changed
                                            </p>
                                            <ul className="mt-1 flex flex-col gap-1">
                                                {s.changes.map((change, k) => (
                                                    <li
                                                        key={k}
                                                        className="flex items-baseline gap-2 text-sm"
                                                    >
                                                        <b
                                                            aria-hidden="true"
                                                            className={cn(
                                                                'grid size-4 shrink-0 translate-y-0.5 place-items-center rounded-control text-sm leading-none font-semibold text-foreground',
                                                                change.kind === 'add' &&
                                                                    'bg-accent/20',
                                                                change.kind === 'mod' &&
                                                                    'bg-surface-raised',
                                                                change.kind === 'del' &&
                                                                    'bg-border',
                                                            )}
                                                        >
                                                            {CHANGE_MARK[change.kind]}
                                                        </b>
                                                        <span className="sr-only">
                                                            {CHANGE_SPOKEN[change.kind]}
                                                        </span>
                                                        <span>{change.text}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>

                    <div className="flex items-stretch gap-3">
                        <button
                            type="button"
                            onClick={() => go(current - 1)}
                            aria-disabled={current === 0}
                            className={cn(buttonBase, current === 0 && 'opacity-50', focusRing)}
                        >
                            <StepLessonIcon name="arrow-left" />
                            Back
                        </button>
                        <button
                            type="button"
                            onClick={() => go(current + 1)}
                            aria-disabled={!next}
                            className={cn(
                                'inline-flex min-h-11 flex-1 items-center justify-between gap-2 rounded-control bg-accent px-4 text-sm font-medium text-accent-foreground',
                                !next && 'opacity-50',
                                focusRing,
                            )}
                        >
                            {next ? `Next: ${next.railLabel ?? next.title}` : 'Lesson complete'}
                            <StepLessonIcon name="arrow-right" />
                        </button>
                    </div>

                    <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-muted">
                        <StepLessonIcon name="keyboard" />
                        <span>
                            <Kbd>←</Kbd> <Kbd>→</Kbd> step
                        </span>
                        <span>
                            <Kbd>R</Kbd> replay
                        </span>
                        <span>
                            <Kbd>Space</Kbd> pause
                        </span>
                    </p>

                    {learn && learn.length > 0 && (
                        <div className="rounded-card border border-border bg-surface p-4">
                            <StepHeading className={eyebrowClass}>You&rsquo;ll learn</StepHeading>
                            <ul className="mt-3 flex flex-col gap-2">
                                {learn.map((item) => {
                                    const { text, from } =
                                        typeof item === 'string'
                                            ? { text: item, from: undefined }
                                            : item;
                                    const on = from !== undefined && current >= from;
                                    return (
                                        <li key={text} className="flex items-start gap-3 text-sm">
                                            <span
                                                aria-hidden="true"
                                                className={cn(
                                                    'mt-0.5 grid size-4 shrink-0 place-items-center rounded-control border border-border bg-surface text-foreground motion-safe:transition-colors',
                                                    on && 'border-foreground bg-accent/30',
                                                )}
                                            >
                                                {on && <StepLessonIcon name="check" size={12} />}
                                            </span>
                                            {on && <span className="sr-only">Reached: </span>}
                                            <span>{text}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
