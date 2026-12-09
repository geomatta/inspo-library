'use client';

import { useEffect, useId, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { addLink, previewLink, type AddStage, type PreviewResult } from '@/app/add/actions';
import { STAGE_EVENT } from '@/components/add-watcher';
import { ShelfSteps } from '@/components/shelf-steps';
import { addPending } from '@/lib/pending-adds';
import { suggestTags, type Picks } from '@/lib/suggest-tags';
import type { Taxonomy } from '@/lib/taxonomy';

/** Three-step progress under the check-in message; follows the watcher's stage events. */
function ShelfProgress({ slug }: { slug: string }) {
    const [stage, setStage] = useState<AddStage>('cataloguing');
    useEffect(() => {
        const on = (e: Event) => {
            const d = (e as CustomEvent<{ slug: string; stage: AddStage }>).detail;
            if (d.slug === slug) setStage(d.stage);
        };
        window.addEventListener(STAGE_EVENT, on);
        return () => window.removeEventListener(STAGE_EVENT, on);
    }, [slug]);
    if (stage === 'failed') {
        return <span className="mt-3 block text-sm">This one got stuck at the front desk. A librarian will look at it.</span>;
    }
    return <ShelfSteps stage={stage} />;
}

type Dim = keyof Picks;

const QUESTIONS: { dim: Dim; title: string; help: string }[] = [
    { dim: 'kind', title: 'Type', help: 'What the link is.' },
    { dim: 'field', title: 'Category', help: 'What area it covers.' },
    { dim: 'purpose', title: 'I want to', help: 'What a person can do with it.' },
    { dim: 'topic', title: 'Tags', help: 'What it is about.' },
];

const EMPTY: Picks = { kind: [], field: [], purpose: [], topic: [] };
const EMPTY_TAGS: Picks = { kind: [], field: [], purpose: [], topic: [] };
const EMPTY_DRAFT: Record<Dim, string> = { kind: '', field: '', purpose: '', topic: '' };

const MAX_OWN = 6; // the server keeps at most six own values per question

const OWN_HELP =
    'Type a value, then press Enter or a comma. Add several at once: motion, hero. Letters, numbers and - . + only, up to six. Use × to remove one.';

type Message = { from: 'you' | 'bot'; body: React.ReactNode };
type Review = Extract<PreviewResult, { status: 'ok' | 'gated' }>;

const field = 'min-h-11 w-full rounded-control border border-border-strong bg-surface px-4 text-base';

const BAD_LINK = 'That does not look like a link. Paste a full web address, like https://example.com.';

/** Accepts "example.com" or a full URL; returns a normalised https link, or null. */
const toLink = (raw: string): string | null => {
    const value = raw.trim();
    if (!value || /\s/.test(value)) return null;
    try {
        const u = new URL(/^[a-z][\w+.-]*:/i.test(value) ? value : `https://${value}`);
        if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
        if (!/^[^.]+(\.[^.]+)+$/.test(u.hostname)) return null;
        return u.toString();
    } catch {
        return null;
    }
};

const GREETING: Message[] = [
    {
        from: 'bot',
        body: 'Paste a link. I read the page, suggest the tags, and you confirm. If I cannot read it, I ask you for a short note.',
    },
];

/** Loading indicator for buttons: a ring that turns (see gallery.css). */
const Spinner = () => <span aria-hidden="true" data-spinner="" />;

/** One own value: lower case, spaces become dashes, only letters, digits and - . + _ (the server accepts the same). */
const toTag = (raw: string) =>
    raw
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w.+-]/g, '')
        .slice(0, 40);

const ErrorIcon = () => (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" className="mt-0.5 shrink-0" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 6v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="10" cy="14" r="1.1" fill="currentColor" />
    </svg>
);

export function AddChat({ taxonomy }: { taxonomy: Taxonomy }) {
    const [pending, start] = useTransition();
    const [website, setWebsite] = useState(''); // honeypot: stays empty for people
    const [url, setUrl] = useState('');
    const [thread, setThread] = useState<Message[]>(GREETING);
    const [review, setReview] = useState<Review | null>(null);
    const [title, setTitle] = useState('');
    const [note, setNote] = useState('');
    const [picks, setPicks] = useState<Picks>(EMPTY);
    const [extra, setExtra] = useState<Picks>(EMPTY_TAGS);
    const [done, setDone] = useState(false);
    const end = useRef<HTMLDivElement>(null);
    const id = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const modalInput = useRef<HTMLInputElement>(null);
    const preview = useRef<HTMLDivElement>(null);
    const box = useRef<HTMLElement>(null);
    const [error, setError] = useState('');

    // The box shows the end of the conversation; it scrolls as messages arrive.
    useEffect(() => {
        if (preview.current) preview.current.scrollTop = preview.current.scrollHeight;
    }, [thread, pending]);

    /*
     * The box and the dialog share one view-transition name, so the browser morphs the box into
     * the dialog and back. Browsers without the API, and reduced motion, switch at once.
     */
    const morph = (change: () => void) => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!document.startViewTransition || reduce) {
            change();
            return Promise.resolve();
        }
        return document.startViewTransition(change).updateCallbackDone;
    };

    /** Puts the cursor at the end of the link field in the dialog. */
    const focusModal = () => {
        const el = modalInput.current;
        if (!el) return;
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
    };

    /** Expands the box into the dialog. */
    const open = () => {
        const d = dialog.current;
        if (!d || d.open) return focusModal();
        void morph(() => {
            box.current?.setAttribute('data-expanded', '');
            d.showModal();
        }).then(focusModal);
    };

    /** Collapses the dialog back into the box. */
    const close = () => {
        void morph(() => {
            dialog.current?.close();
            box.current?.removeAttribute('data-expanded');
        });
    };

    // The greeting is the first message; anything after it means a conversation has started.
    const started = thread.length > 1;

    /** Send from the box: check the link, expand, then read it. A bad link stays in the box with a message. */
    const send = (e: React.FormEvent) => {
        e.preventDefault();
        if (!toLink(url)) {
            setError(BAD_LINK);
            return;
        }
        open();
        read(e);
    };

    useEffect(() => {
        end.current?.scrollIntoView({ block: 'nearest' });
    }, [thread, review]);

    const say = (from: Message['from'], body: React.ReactNode) =>
        setThread((t) => [...t, { from, body }]);

    const reset = () => {
        setReview(null);
        setTitle('');
        setNote('');
        setPicks(EMPTY);
        setExtra(EMPTY_TAGS);
        setDraft(EMPTY_DRAFT);
        setUrl('');
        setDone(false);
    };

    const startOver = () => {
        reset();
        setError('');
        setThread(GREETING);
        modalInput.current?.focus();
    };

    // A plain <a> (full load) so the browser scrolls to the card and :target highlights it.
    const existingNote = (existing: string, slug?: string) =>
        slug ? (
            <>
                This link is already in the library as{' '}
                <a href={`/library/${slug}`} data-link="">
                    “{existing}”
                </a>
                .
            </>
        ) : (
            <>
                This link is already in the library as “{existing}”. See it on the{' '}
                <Link href="/library" data-link="">
                    Library page
                </Link>
                .
            </>
        );

    const read = (e: React.FormEvent) => {
        e.preventDefault();
        if (pending) return;
        const value = toLink(url);
        if (!value) {
            setError(BAD_LINK);
            return;
        }
        setError('');
        say('you', value);
        setReview(null);
        start(async () => {
            const r = await previewLink({ url: value, website });
            if (r.status === 'error') return say('bot', r.message);
            if (r.status === 'refused') return say('bot', 'I cannot add that link.');
            if (r.status === 'duplicate') return say('bot', existingNote(r.existing, r.slug));
            setReview(r);
            setTitle(r.title);
            if (r.status === 'ok') {
                setPicks(suggestTags({ host: r.host, path: r.path, title: r.title, text: r.text, ogType: r.ogType }, taxonomy));
                say('bot', 'I read the page. My picks are marked. Change anything, then add it.');
            } else {
                setPicks(EMPTY);
                say(
                    'bot',
                    'I could not read this page (it may need a login or blocks bots). Tell me what it is in one line, give it a title, and answer the questions.',
                );
            }
        });
    };

    const toggle = (dim: Dim, value: string) =>
        setPicks((p) => ({
            ...p,
            [dim]: p[dim].includes(value) ? p[dim].filter((v) => v !== value) : [...p[dim], value],
        }));

    const [draft, setDraft] = useState<Record<Dim, string>>(EMPTY_DRAFT);
    const [live, setLive] = useState('');

    /** Tags grow with the Type: resource kinds for a resource, industry and style for inspiration. */
    const optionsFor = (dim: Dim) =>
        dim !== 'topic'
            ? taxonomy[dim]
            : [
                  ...taxonomy.topic,
                  ...(picks.kind.includes('resource') ? taxonomy.resource : []),
                  ...(picks.kind.includes('inspiration') ? [...taxonomy.industry, ...taxonomy.style] : []),
              ];

    /** Adds own values: a known value is selected, a new one becomes a chip. */
    const commit = (dim: Dim, raw?: string) => {
        const values = (raw ?? draft[dim]).split(',').map(toTag).filter(Boolean);
        if (values.length === 0) return;
        let note = '';
        for (const v of values) {
            const known = optionsFor(dim).find((t) => t.value === v || t.label.toLowerCase() === v);
            if (known) {
                setPicks((p) => (p[dim].includes(known.value) ? p : { ...p, [dim]: [...p[dim], known.value] }));
                note = `${known.label} selected.`;
            } else if (extra[dim].includes(v)) {
                note = `${v} is already added.`;
            } else if (extra[dim].length >= MAX_OWN) {
                note = `You can add up to ${MAX_OWN} of your own. Remove one first.`;
                break;
            } else {
                setExtra((x) => (x[dim].includes(v) || x[dim].length >= MAX_OWN ? x : { ...x, [dim]: [...x[dim], v] }));
                note = `${v} added.`;
            }
        }
        if (raw === undefined) setDraft((d) => ({ ...d, [dim]: '' }));
        setLive(note);
    };

    const removeOwn = (dim: Dim, v: string) => {
        setExtra((x) => ({ ...x, [dim]: x[dim].filter((y) => y !== v) }));
        setLive(`${v} removed.`);
    };

    const onDraft = (dim: Dim, value: string) => {
        // A comma (typed or pasted) closes a value, so "a, b, c" becomes three.
        if (value.includes(',')) {
            const parts = value.split(',');
            const rest = parts.pop() ?? '';
            commit(dim, parts.join(','));
            setDraft((d) => ({ ...d, [dim]: rest }));
        } else {
            setDraft((d) => ({ ...d, [dim]: value }));
        }
    };

    const onDraftKey = (dim: Dim, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            commit(dim);
        } else if (e.key === 'Backspace' && draft[dim] === '' && extra[dim].length > 0) {
            removeOwn(dim, extra[dim][extra[dim].length - 1]);
        }
    };

    const add = () => {
        if (!review || pending) return;
        // Asked on this click (a user gesture), and only once: the answer is remembered by the browser.
        if ('Notification' in window && Notification.permission === 'default') void Notification.requestPermission();
        say('you', 'Add it to the library.');
        start(async () => {
            const r = await addLink({
                url: review.url,
                website,
                title,
                note,
                picks,
                extra,
            });
            if (r.status === 'error') return say('bot', r.message);
            if (r.status === 'refused') {
                setReview(null);
                return say('bot', 'I cannot add that link.');
            }
            if (r.status === 'duplicate') {
                setReview(null);
                return say('bot', existingNote(r.existing, r.slug));
            }
            setReview(null);
            setDone(true);
            // Dry run (local testing) walks through the same stages without a PR (pr 0).
            const pr = r.status === 'added' ? r.pr : 0;
            addPending({ pr, slug: r.slug, title, startedAt: Date.now() });
            say(
                'bot',
                <>
                    <strong>Checked in!</strong> Your link is at the front desk. Our librarian is cataloguing it and
                    finding it a good shelf. Feel free to wander off — we&rsquo;ll tap you on the shoulder when it&rsquo;s
                    ready to borrow.
                    <ShelfProgress slug={r.slug} />
                </>,
            );
        });
    };

    const canAdd = review !== null && title.trim() !== '' && picks.kind.length + extra.kind.length > 0 && (review.status === 'ok' || note.trim() !== '');

    const body = (
        <div>
            <div
                role="log"
                aria-live="polite"
                aria-label="Conversation"
                className="flex flex-col gap-3"
            >
                {thread.map((m, i) => (
                    <p
                        key={i}
                        data-chat={m.from}
                        className="max-w-[85%] rounded-card px-4 py-3 wrap-break-word"
                    >
                        {m.body}
                    </p>
                ))}
                {pending ? (
                    <p data-chat="bot" className="max-w-[85%] rounded-card px-4 py-3 text-muted">
                        Working…
                    </p>
                ) : null}
                <div ref={end} />
            </div>

            {review ? (
                <section aria-label="Review" className="mt-4 rounded-card border border-border bg-surface-raised p-4 tablet:p-6">
                    {review.status === 'ok' ? (
                        <div className="flex gap-4">
                            {review.image ? (
                                // eslint-disable-next-line @next/next/no-img-element -- remote preview image, host unknown
                                <img src={review.image} alt="" width={96} height={96} className="h-24 w-24 shrink-0 rounded-control object-cover" />
                            ) : null}
                            <div className="min-w-0">
                                <p className="font-semibold wrap-break-word">{review.title}</p>
                                {review.description ? <p className="mt-1 text-sm text-muted wrap-break-word">{review.description}</p> : null}
                                <p className="mt-1 text-sm text-muted break-all">{review.url}</p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-muted break-all">{review.url}</p>
                    )}

                    <p role="status" className="sr-only">
                        {live}
                    </p>
                    <label className="mt-4 block">
                        <span className="mb-1 block text-sm text-muted">Title</span>
                        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={160} className={field} />
                    </label>
                    <label className="mt-4 block">
                        <span className="mb-1 block text-sm text-muted">
                            {review.status === 'ok' ? 'Note (optional)' : 'What is it? One line (required)'}
                        </span>
                        <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={400} className={field} />
                    </label>

                    {QUESTIONS.map(({ dim, title: q, help }, n) => (
                        <fieldset key={dim} className="mt-6">
                            <legend className="font-semibold">
                                {n + 1}. {q} <span className="font-regular text-sm text-muted">{help}</span>
                            </legend>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {optionsFor(dim).map((v) => {
                                    const on = picks[dim].includes(v.value);
                                    return (
                                        <label
                                            key={v.value}
                                            data-pill=""
                                            aria-pressed={on}
                                            title={v.meaning}
                                            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control px-4 text-sm has-focus-visible:outline-2"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={on}
                                                onChange={() => toggle(dim, v.value)}
                                                className="sr-only"
                                            />
                                            {v.label}
                                        </label>
                                    );
                                })}
                                {extra[dim].map((v) => (
                                    <span
                                        key={v}
                                        data-pill=""
                                        aria-pressed="true"
                                        className="inline-flex min-h-11 items-center rounded-control pl-4 text-sm"
                                    >
                                        {v}
                                        <button
                                            type="button"
                                            onClick={() => removeOwn(dim, v)}
                                            aria-label={`Remove ${v}`}
                                            className="inline-flex size-11 items-center justify-center rounded-pill"
                                        >
                                            <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                                                <path d="M6 6l12 12M18 6L6 18" />
                                            </svg>
                                        </button>
                                    </span>
                                ))}
                            </div>
                            <input
                                value={draft[dim]}
                                onChange={(e) => onDraft(dim, e.target.value)}
                                onKeyDown={(e) => onDraftKey(dim, e)}
                                onBlur={() => commit(dim)}
                                placeholder="Add your own…"
                                aria-label={`Add your own ${q}`}
                                aria-describedby={`${id}-${dim}-help`}
                                maxLength={60}
                                enterKeyHint="enter"
                                className={`${field} mt-2`}
                            />
                            <p id={`${id}-${dim}-help`} className="mt-1 text-xs text-muted">
                                {OWN_HELP}
                            </p>
                        </fieldset>
                    ))}

                    <button
                        type="button"
                        onClick={add}
                        disabled={!canAdd && !pending}
                        aria-disabled={pending || undefined}
                        data-loading={pending ? '' : undefined}
                        data-pill=""
                        aria-pressed={canAdd}
                        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-control px-6 text-base disabled:opacity-50"
                    >
                        {pending ? <Spinner /> : null}
                        {pending ? 'Adding…' : 'Add to library'}
                    </button>
                </section>
            ) : null}

            {done ? (
                <button type="button" onClick={reset} data-pill="" className="mt-4 inline-flex min-h-11 items-center rounded-control px-6 text-base">
                    Add another link
                </button>
            ) : null}

            {review === null && !done ? (
                <form onSubmit={read} noValidate className="mt-6 flex flex-col gap-3 tablet:flex-row tablet:items-start">
                    <label className="block flex-1">
                        <span className="sr-only">Link to add</span>
                        <input
                            ref={modalInput}
                            type="url"
                            value={url}
                            onChange={(e) => {
                                setUrl(e.target.value);
                                setError('');
                            }}
                            placeholder="https://…"
                            aria-invalid={error ? true : undefined}
                            aria-describedby={error ? `${id}-error` : undefined}
                            className={field}
                        />
                        {error ? (
                            <span id={`${id}-error`} role="alert" data-field-error="" className="mt-2 flex items-start gap-2 text-sm">
                                <ErrorIcon />
                                {error}
                            </span>
                        ) : null}
                    </label>
                    <label aria-hidden="true" className="absolute -left-2499 h-0 w-0 overflow-hidden">
                        Website
                        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                    </label>
                    <button
                        type="submit"
                        aria-disabled={pending || undefined}
                        data-loading={pending ? '' : undefined}
                        data-pill=""
                        aria-pressed="true"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-6 text-base"
                    >
                        {pending ? <Spinner /> : null}
                        {pending ? 'Reading…' : 'Read the link'}
                    </button>
                </form>
            ) : null}
        </div>
    );

    return (
        <>
            <section
                ref={box}
                aria-label="Add a link"
                data-chat-box=""
                data-glass=""
                className="mx-auto mt-8 w-full max-w-180 overflow-hidden rounded-panel border border-border bg-surface-raised text-left shadow-card"
            >
                {started ? (
                    <div
                        ref={preview}
                        role="button"
                        tabIndex={0}
                        aria-label="Open the conversation"
                        data-chat-preview=""
                        onClick={open}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                open();
                            }
                        }}
                        className="flex flex-col gap-2 border-b border-border p-4"
                    >
                        {thread.map((m, i) => (
                            <p key={i} data-chat={m.from} className="max-w-[85%] rounded-card px-4 py-2 text-sm wrap-break-word">
                                {m.body}
                            </p>
                        ))}
                        {pending ? (
                            <p data-chat="bot" className="max-w-[85%] rounded-card px-4 py-2 text-sm text-muted">
                                Working…
                            </p>
                        ) : null}
                    </div>
                ) : null}
                <form onSubmit={send} noValidate className="px-5 pt-4 pb-3">
                    <label className="block">
                        <span className="sr-only">Link to add</span>
                        <input
                            type="url"
                            value={url}
                            onChange={(e) => {
                                if (done) reset();
                                setUrl(e.target.value);
                                setError('');
                                if (started) open();
                            }}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={error ? `${id}-hint` : undefined}
                            placeholder="Paste a link to add it to the library…"
                            className="min-h-11 w-full bg-transparent text-base text-foreground placeholder:text-muted focus:outline-none"
                        />
                    </label>
                    <div className="mt-3 flex items-center justify-between gap-4">
                        <p id={`${id}-hint`} role={error ? 'alert' : undefined} data-field-error={error ? '' : undefined} className="flex items-center gap-2 text-sm text-muted">
                            {error ? (
                                <>
                                    <ErrorIcon />
                                    {error}
                                </>
                            ) : (
                                'Reads the page and suggests tags'
                            )}
                        </p>
                        <button
                            type="submit"
                            aria-label={pending ? 'Reading the link' : 'Send the link'}
                            aria-disabled={pending || undefined}
                            data-loading={pending ? '' : undefined}
                            data-chat-send=""
                            className="inline-flex size-11 shrink-0 items-center justify-center rounded-pill"
                        >
                            {pending ? (
                                <Spinner />
                            ) : (
                                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 19V5M5 12l7-7 7 7" />
                                </svg>
                            )}
                        </button>
                    </div>
                </form>
            </section>

            <dialog
                ref={dialog}
                data-chat-dialog=""
                data-glass="strong"
                aria-labelledby={`${id}-title`}
                onCancel={(e) => {
                    e.preventDefault();
                    close();
                }}
                onClose={() => box.current?.removeAttribute('data-expanded')}
                onClick={(e) => {
                    if (e.target === dialog.current) close();
                }}
                className="rounded-panel border border-border bg-surface-raised text-left text-foreground"
            >
                <div data-glass-bar="" className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border px-5 py-3">
                    <h2 id={`${id}-title`} className="text-lg font-semibold">
                        Add a link
                    </h2>
                    <div className="flex items-center gap-1">
                    {started ? (
                        <button
                            type="button"
                            onClick={startOver}
                            disabled={pending}
                            data-chat-close=""
                            className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 text-sm"
                        >
                            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
                            </svg>
                            Start over
                        </button>
                    ) : null}
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close the conversation"
                        data-chat-close=""
                        className="inline-flex size-11 items-center justify-center rounded-pill"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                    </div>
                </div>
                <div className="p-5 tablet:p-6">{body}</div>
            </dialog>
        </>
    );
}
