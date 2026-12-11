'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import heroImage from '../../public/images/hero-library.jpg';
import { AddChat } from '@/components/add-chat';
import type { Taxonomy } from '@/lib/taxonomy';

/** "Add a link" block above the footer on every page except the homepage, which has it as its hero. */
export function AddLinkSection({ taxonomy }: { taxonomy: Taxonomy }) {
    if (usePathname() === '/') return null;
    return (
        <section
            aria-labelledby="add-link-title"
            data-add-section=""
            
            className="relative isolate mt-16 flex flex-col items-center gap-3 px-4 py-20 text-center tablet:px-8 tablet:py-28"
        >
            <div data-add-section-media="" aria-hidden="true">
                <Image src={heroImage} alt="" fill sizes="(min-width: 1440px) 1440px, 100vw" placeholder="blur" quality={75} className="object-cover" />
            </div>
            <h2 id="add-link-title" data-gradient-text="" className="w-fit text-2xl font-semibold tracking-tight">
                Add a link
            </h2>
            <p className="max-w-180 text-muted">
                Paste a link. It is read, tagged and added to the library. You answer a few questions when it is unclear.
            </p>
            <div className="w-full">
                <AddChat taxonomy={taxonomy} />
            </div>
        </section>
    );
}
