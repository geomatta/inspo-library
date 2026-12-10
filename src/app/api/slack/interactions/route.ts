import { after } from 'next/server';
import { createEntry } from '@/lib/add-core';
import { checkLink } from '@/lib/link-safety';
import { fetchPreview } from '@/lib/link-preview';
import { cleanTitle, tidy } from '@/lib/tidy-text';
import { addModal, readAnswers, slackApi, verifySlack } from '@/lib/slack';
import { getTaxonomy } from '@/lib/taxonomy';

type Payload = {
    type: 'block_actions' | 'view_submission' | 'view_closed';
    trigger_id: string;
    actions?: { action_id: string; value?: string; selected_option?: { value: string } }[];
    view?: { id: string; private_metadata: string; state: { values: never } };
};

const SITE = () => `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'inspo-library.vercel.app'}`;

/** Slack interactivity: the button opens the modal, picking a Type changes its questions, Add opens the PR. */
export async function POST(req: Request) {
    const raw = await req.text();
    if (!verifySlack(raw, req.headers)) return new Response('bad signature', { status: 401 });
    const p = JSON.parse(new URLSearchParams(raw).get('payload') ?? '{}') as Payload;
    const tax = getTaxonomy();

    if (p.type === 'block_actions' && p.actions?.[0]) {
        const a = p.actions[0];
        if (a.action_id === 'open_add' && a.value) {
            const meta = JSON.parse(a.value) as { url: string; channel: string; ts: string };
            if (!checkLink(meta.url).ok) return new Response('ok');
            // Slack wants the modal within 3 seconds: open it at once, then fill Title and Note from the page.
            const opened = await slackApi('views.open', { trigger_id: p.trigger_id, view: addModal(meta, tax) });
            const viewId = opened.view?.id;
            const hash = opened.view?.hash;
            if (viewId && hash) {
                after(async () => {
                    try {
                        const page = await fetchPreview(new URL(meta.url));
                        if (page.status !== 'ok') return;
                        const filled = { ...meta, title: cleanTitle(page.title), note: tidy(page.description) };
                        // The hash makes Slack refuse the update when the person already changed the modal.
                        await slackApi('views.update', { view_id: viewId, hash, view: addModal(filled, tax) });
                    } catch {
                        // The modal still works with empty fields.
                    }
                });
            }
        } else if (a.action_id === 'kind' && p.view) {
            const meta = JSON.parse(p.view.private_metadata);
            await slackApi('views.update', {
                view_id: p.view.id,
                view: addModal(meta, tax, a.selected_option?.value ?? ''),
            });
        }
        return new Response('');
    }

    if (p.type === 'view_submission' && p.view) {
        const meta = JSON.parse(p.view.private_metadata) as { url: string; channel: string; ts: string };
        const answers = readAnswers(p.view.state.values);
        if (!answers.picks.kind[0]) {
            return Response.json({ response_action: 'errors', errors: { kind: 'Pick a Type first.' } });
        }
        const safe = checkLink(meta.url);
        if (!safe.ok) return Response.json({ response_action: 'clear' });
        // Slack wants an answer within 3 seconds, so the PR is opened after the reply.
        after(async () => {
            const post = (text: string) =>
                slackApi('chat.postMessage', { channel: meta.channel, thread_ts: meta.ts, text, unfurl_links: false }).catch(() => {});
            const r = await createEntry(safe.url, answers);
            if (r.status === 'added') {
                await post(
                    `:books: Checked in at the front desk! Our librarian is cataloguing it and finding it a shelf (${r.prUrl}). It will be on the shelf here in a few minutes: ${SITE()}/library/${r.slug}`,
                );
            } else if (r.status === 'duplicate') {
                await post(`:book: Already on the shelf${r.slug ? `: ${SITE()}/library/${r.slug}` : '.'}`);
            } else if (r.status === 'error') {
                await post(`:warning: Stuck at the front desk: ${r.message}`);
            } else if (r.status === 'refused') {
                await post(':no_entry_sign: Not for the shelf: I cannot add this link.');
            }
        });
        return Response.json({ response_action: 'clear' });
    }
    return new Response('');
}
