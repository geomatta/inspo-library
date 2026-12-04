import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { InstallBlock } from '@/components/install-block';
import { Prose } from '@/components/prose';
import { Tabs } from '@/components/tabs';
import { getAiIndex, kindPath, type AiItem } from '@/lib/ai';

const href = (i: AiItem) => `/ai/${kindPath(i.kind)}/${i.slug}`;

async function Detail({ params }: { params: Promise<{ kind: string; slug: string }> }) {
    const { kind, slug } = await params;
    const { items } = getAiIndex();
    const item = items.find((i) => kindPath(i.kind) === kind && i.slug === slug);
    if (!item) notFound();

    const byName = (name: string) => items.find((i) => i.name === name);
    const parent = item.partOf ? byName(item.partOf) : undefined;
    const children = items.filter((i) => i.partOf === item.name);
    const noInstall = /^not found/i.test(item.install);

    const tabs = [
        {
            id: 'overview',
            label: 'Overview',
            content: (
                <div className="grid gap-6">
                    <section aria-labelledby="what">
                        <h2 id="what" className="mb-2 text-lg font-semibold">
                            What it is
                        </h2>
                        <Prose text={item.whatItIs} />
                    </section>
                    <section aria-labelledby="does">
                        <h2 id="does" className="mb-2 text-lg font-semibold">
                            What it does
                        </h2>
                        <Prose text={item.whatItDoes} />
                    </section>
                </div>
            ),
        },
        {
            id: 'use',
            label: 'When to use',
            content: (
                <div className="grid gap-6">
                    <section aria-labelledby="use-when">
                        <h2 id="use-when" className="mb-2 text-lg font-semibold">
                            Use when
                        </h2>
                        <p className="max-w-[70ch] text-sm">{item.useWhen}</p>
                    </section>
                    {item.stack.length > 0 && (
                        <section aria-labelledby="stack">
                            <h2 id="stack" className="mb-2 text-lg font-semibold">
                                Fits these stacks
                            </h2>
                            <ul className="flex flex-wrap gap-2">
                                {item.stack.map((s) => (
                                    <li key={s} data-chip="stack">
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                    {item.pairsWith.length > 0 && (
                        <section aria-labelledby="pairs">
                            <h2 id="pairs" className="mb-2 text-lg font-semibold">
                                Pairs with
                            </h2>
                            <ul className="flex flex-wrap gap-2">
                                {item.pairsWith.map((name) => {
                                    const other = byName(name);
                                    return (
                                        <li key={name}>
                                            {other ? (
                                                <Link href={href(other)} data-chip="" data-link="">
                                                    {name}
                                                </Link>
                                            ) : (
                                                <span data-chip="" className="text-muted">
                                                    {name}
                                                </span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    )}
                </div>
            ),
        },
        ...(item.notes
            ? [
                  {
                      id: 'notes',
                      label: 'Notes',
                      content: <Prose text={item.notes} />,
                  },
              ]
            : []),
    ];

    return (
        <>
            {parent && (
                <p className="mb-2 text-sm text-muted">
                    Part of{' '}
                    <Link href={href(parent)} data-link="">
                        {parent.name}
                    </Link>
                </p>
            )}

            <header data-panel="brand" className="p-6">
                <h1 className="text-2xl font-semibold tracking-tight break-words">{item.name}</h1>
                <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                    <li data-type-badge="" className="rounded-pill px-3 py-1">
                        {item.providedBy || 'user'}
                    </li>
                    {item.invocation && (
                        <li className="rounded-pill border border-border px-3 py-1 text-muted">
                            {item.invocation}
                        </li>
                    )}
                    {item.transport && (
                        <li className="rounded-pill border border-border px-3 py-1 text-muted">
                            {item.transport}
                        </li>
                    )}
                    {item.areaTags.map((t) => (
                        <li
                            key={t}
                            className="rounded-pill border border-border px-3 py-1 text-muted"
                        >
                            {t}
                        </li>
                    ))}
                </ul>
                <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-sm">
                    <div>
                        <dt className="text-muted">Source</dt>
                        <dd>
                            <a
                                href={item.source}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-link=""
                                className="inline-flex min-h-11 items-center break-all"
                            >
                                {item.source.replace(/^https?:\/\//, '')}
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </dd>
                    </div>
                    {item.author && (
                        <div>
                            <dt className="text-muted">Author</dt>
                            <dd className="flex min-h-11 items-center">{item.author}</dd>
                        </div>
                    )}
                    {item.license && (
                        <div>
                            <dt className="text-muted">Licence</dt>
                            <dd className="flex min-h-11 items-center">{item.license}</dd>
                        </div>
                    )}
                    {item.added && (
                        <div>
                            <dt className="text-muted">Added</dt>
                            <dd className="flex min-h-11 items-center">{item.added}</dd>
                        </div>
                    )}
                </dl>
            </header>

            <section aria-labelledby="install" data-panel="" className="mt-6 p-6">
                <h2 id="install" className="mb-3 text-lg font-semibold">
                    Install
                </h2>
                {noInstall ? (
                    <p className="text-sm text-muted">
                        No public install instructions. See the notes and the source link.
                    </p>
                ) : (
                    <InstallBlock install={item.install} />
                )}
                {item.installNotes && (
                    <details data-accordion="" className="mt-4">
                        <summary>Install details</summary>
                        <div data-accordion-body="">
                            <Prose text={item.installNotes} />
                        </div>
                    </details>
                )}
            </section>

            {children.length > 0 && (
                <details data-accordion="" open className="mt-6">
                    <summary>Includes {children.length} skills</summary>
                    <div data-accordion-body="">
                        <ul data-bullets="" className="text-sm">
                            {children.map((c) => (
                                <li key={c.slug}>
                                    <Link href={href(c)} data-link="">
                                        {c.name}
                                    </Link>
                                    <span className="text-muted"> · {c.useWhen}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </details>
            )}

            <div data-panel="" className="mt-6 p-6">
                <Tabs tabs={tabs} label="Details" />
            </div>
        </>
    );
}

export default function Page(props: PageProps<'/ai/[kind]/[slug]'>) {
    return (
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
            <Detail params={props.params} />
        </Suspense>
    );
}
