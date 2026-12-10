import { after } from 'next/server';
import { createEntry, duplicate, loadIndex } from '@/lib/add-core';
import { findInIndex } from '@/lib/add-entry';
import { fetchPreview } from '@/lib/link-preview';
import { checkLink, pageIsBlocked } from '@/lib/link-safety';
import { addedReply, buttonBlocks, duplicateReply, firstLink, slackApi, verifySlack } from '@/lib/slack';
import { assessLink } from '@/lib/suggest-tags';
import { getTaxonomy } from '@/lib/taxonomy';
import { cleanTitle } from '@/lib/tidy-text';

// Reading the page and adding the entry run after the answer to Slack, so give them time.
export const maxDuration = 60;

const NO_TAGS = { kind: [], field: [], purpose: [], topic: [] };

/**
 * Slack Events API: answers the URL check, then reads every link posted in the channel.
 * A clear link is added at once. An unclear one gets the "Add to library" button.
 * When something goes wrong nothing is posted, so the local intake picks the link up later.
 */
export async function POST(req: Request) {
    const raw = await req.text();
    if (!verifySlack(raw, req.headers)) return new Response('bad signature', { status: 401 });
    // Slack retries slow answers; the first delivery already did the work.
    if (req.headers.get('x-slack-retry-num')) return new Response('ok');

    const body = JSON.parse(raw) as {
        type: string;
        challenge?: string;
        event?: { type: string; subtype?: string; bot_id?: string; text?: string; channel?: string; ts?: string; thread_ts?: string };
    };
    if (body.type === 'url_verification') return Response.json({ challenge: body.challenge });

    const e = body.event;
    const only = process.env.SLACK_CHANNEL_ID;
    if (e?.type !== 'message' || e.subtype || e.bot_id || !e.text || !e.channel || !e.ts) return new Response('ok');
    if (e.thread_ts || (only && e.channel !== only)) return new Response('ok');

    const link = firstLink(e.text);
    const safe = link ? checkLink(link) : null;
    if (!link || !safe?.ok) return new Response('ok');

    const { channel, ts } = e;
    after(async () => {
        const post = (text: string, blocks?: unknown[]) =>
            slackApi('chat.postMessage', { channel, thread_ts: ts, text, ...(blocks ? { blocks } : {}), unfurl_links: false }).catch(() => {});
        try {
            const url = safe.url.toString();
            const existing = findInIndex((await loadIndex()).text, url);
            if (existing) {
                await post(duplicateReply(duplicate(existing, url).slug));
                return;
            }
            const page = await fetchPreview(safe.url);
            if (page.status === 'ok' && pageIsBlocked(page.text)) return;

            const title = page.status === 'ok' ? cleanTitle(page.title) : '';
            const verdict =
                page.status === 'ok' && title
                    ? assessLink(
                          { host: safe.url.hostname, path: safe.url.pathname, title: page.title, text: page.text, ogType: page.ogType, description: page.description },
                          getTaxonomy(),
                      )
                    : null;
            if (!verdict?.clear) {
                await post('Shelve this link in the Inspo library?', buttonBlocks(link, channel, ts));
                return;
            }

            const r = await createEntry(safe.url, { title, note: '', picks: verdict.picks, extra: NO_TAGS });
            if (r.status === 'added') await post(addedReply(r.slug, title));
            else if (r.status === 'duplicate') await post(duplicateReply(r.slug));
            // Any other result: post nothing. The intake finds the link without a reply and handles it.
        } catch {
            // Same: no reply, so the intake picks the link up.
        }
    });
    return new Response('ok');
}
