import type { ReactNode } from 'react';

const BULLET = /^\s*(?:[-*•]|\d+\.)\s+/;

/** Renders plain text as paragraphs and bullet lists (lines starting with "- ", "* " or "1."). */
export function Prose({ text }: { text: string }) {
    if (!text.trim()) return null;
    const blocks: ReactNode[] = [];
    let list: string[] = [];
    let para: string[] = [];

    const flushList = () => {
        if (!list.length) return;
        const items = list;
        blocks.push(
            <ul key={`ul-${blocks.length}`} data-bullets="" className="text-sm">
                {items.map((li, i) => (
                    <li key={i}>{li}</li>
                ))}
            </ul>,
        );
        list = [];
    };
    const flushPara = () => {
        if (!para.length) return;
        blocks.push(
            <p key={`p-${blocks.length}`} className="max-w-[70ch] text-sm">
                {para.join(' ')}
            </p>,
        );
        para = [];
    };

    for (const line of text.split('\n')) {
        if (BULLET.test(line)) {
            flushPara();
            list.push(line.replace(BULLET, '').trim());
        } else if (!line.trim()) {
            flushPara();
            flushList();
        } else if (list.length) {
            list[list.length - 1] += ` ${line.trim()}`;
        } else {
            para.push(line.trim());
        }
    }
    flushPara();
    flushList();

    return <div className="grid gap-3">{blocks}</div>;
}
