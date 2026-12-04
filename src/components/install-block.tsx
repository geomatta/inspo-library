import { CopyButton } from '@/components/copy-button';

/** Splits "a then b" into steps. Slash commands each become a step. */
const steps = (install: string) =>
    install
        .split(/\s+then\s+/i)
        .map((s) => s.trim())
        .filter(Boolean);

/** One command line with a copy button, or a numbered list when the install has several steps. */
export function InstallBlock({ install }: { install: string }) {
    const list = steps(install);
    if (list.length < 2) {
        return (
            <div className="flex flex-wrap items-center gap-2">
                <code data-cmd="">{install}</code>
                <CopyButton text={install} label="Copy install" />
            </div>
        );
    }
    return (
        <ol data-steps="">
            {list.map((cmd) => (
                <li key={cmd}>
                    <code data-cmd="">{cmd}</code>
                    <CopyButton text={cmd} label="Copy step" />
                </li>
            ))}
        </ol>
    );
}
