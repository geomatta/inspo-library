import { after } from 'next/server';
import { checkLink } from '@/lib/link-safety';
import { buttonBlocks, firstLink, slackApi, verifySlack } from '@/lib/slack';

/** Slack Events API: answers the URL check and puts an "Add to library" button under a posted link. */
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
    if (!link || !checkLink(link).ok) return new Response('ok');

    const { channel, ts } = e;
    after(async () => {
        try {
            await slackApi('chat.postMessage', {
                channel,
                thread_ts: ts,
                text: 'Shelve this link in the Inspo library?',
                blocks: buttonBlocks(link, channel, ts),
                unfurl_links: false,
            });
        } catch {
            // Nothing to report to: the local intake still picks the link up.
        }
    });
    return new Response('ok');
}
