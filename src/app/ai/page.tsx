import type { Metadata } from 'next';
import { AiView } from '@/components/ai-view';
import { getAiIndex } from '@/lib/ai';
import { getTaxonomy } from '@/lib/taxonomy';

export const metadata: Metadata = {
    title: 'AI · Inspo',
    description:
        'Agent skills, MCP servers and articles about AI, with what they do and how to install them.',
};

export default function AiPage() {
    const { items, articles } = getAiIndex();
    return (
        <>
            <h1 data-gradient-text="" className="w-fit text-2xl font-semibold tracking-tight">
                AI
            </h1>
            <p className="mt-2 text-muted">
                Skills, MCP servers and articles, each with what it does and how to install it. AIs
                can read the same list at{' '}
                <a href="/ai/index.json" data-link="">
                    /ai/index.json
                </a>{' '}
                and{' '}
                <a href="/llms.txt" data-link="">
                    /llms.txt
                </a>
                .
            </p>
            <AiView items={items} articles={articles} taxonomy={getTaxonomy()} />
        </>
    );
}
