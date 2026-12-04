import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getAll } from '@/lib/registry';
import { CopyButton } from '@/components/copy-button';
import { DemoFrame } from '@/components/demo-frame';

const REPO = 'https://github.com/geomatta/inspo-library/blob/develop';
const link = 'inline-flex min-h-11 items-center';

async function Detail({ params }: { params: Promise<{ category: string; name: string }> }) {
    const { category, name } = await params;
    const item = getAll().find(
        ({ path, meta }) => meta.category === category && path.split('/').pop() === name,
    );
    if (!item) notFound();
    const { meta, Demo, prompt, code, assets, path } = item;
    return (
        <>
            <h1 className="text-2xl font-semibold tracking-tight">{meta.title}</h1>
            <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-muted">
                <a
                    href={meta.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-link=""
                    className={link}
                >
                    Source<span className="sr-only"> (opens in a new tab)</span>
                </a>
                {meta.entry && (
                    <a
                        href={`${REPO}/library/entries/${meta.entry}.md`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-link=""
                        className={link}
                    >
                        Library entry<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                )}
                <a
                    href={`${REPO}/components/${path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-link=""
                    className={link}
                >
                    Files on GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
            </p>

            <section aria-labelledby="demo" className="mt-6">
                <h2 id="demo" className="sr-only">
                    Demo
                </h2>
                <DemoFrame>
                    <Demo />
                </DemoFrame>
            </section>

            <section aria-labelledby="features" className="mt-10">
                <h2 id="features" className="text-lg font-semibold">
                    Features
                </h2>
                <ul className="mt-3 list-disc pl-6 text-sm">
                    {meta.features.map((f) => (
                        <li key={f}>{f}</li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="tokens" className="mt-10">
                <h2 id="tokens" className="text-lg font-semibold">
                    Tokens
                </h2>
                <p className="mt-3 flex flex-wrap gap-2 text-sm">
                    {meta.tokens.map((t) => (
                        <code key={t} className="rounded-pill border border-border px-3 py-1">
                            {t}
                        </code>
                    ))}
                </p>
            </section>

            {assets.length > 0 && (
                <section aria-labelledby="assets" className="mt-10">
                    <h2 id="assets" className="text-lg font-semibold">
                        Assets
                    </h2>
                    <ul className="mt-3 flex flex-col text-sm">
                        {assets.map((a) => (
                            <li key={a.key}>
                                <a href={a.url} download data-link="" className={link}>
                                    {a.key}
                                    <span className="sr-only"> (download)</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {prompt && (
                <section aria-labelledby="prompt" className="mt-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 id="prompt" className="text-lg font-semibold">
                            Prompt for AI
                        </h2>
                        <CopyButton text={prompt} label="Copy prompt" />
                    </div>
                    <pre className="mt-3 max-h-96 overflow-auto rounded-card border border-border bg-surface-raised p-4 text-sm whitespace-pre-wrap">
                        {prompt}
                    </pre>
                </section>
            )}

            <section aria-labelledby="code" className="mt-10">
                <h2 id="code" className="text-lg font-semibold">
                    Code
                </h2>
                {code.map((c) => (
                    <details key={c.file} className="mt-3 rounded-card border border-border">
                        <summary className="flex min-h-11 cursor-pointer items-center px-4 text-sm font-medium">
                            {c.file}
                        </summary>
                        <div className="flex justify-end px-4">
                            <CopyButton text={c.text} label={`Copy ${c.file}`} />
                        </div>
                        <pre className="max-h-96 overflow-auto p-4 text-sm">{c.text}</pre>
                    </details>
                ))}
            </section>
        </>
    );
}

export default function Page(props: PageProps<'/c/[category]/[name]'>) {
    return (
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
            <Detail params={props.params} />
        </Suspense>
    );
}
