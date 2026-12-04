/**
 * Reactive CSS rules of Wallpaper (runtime: `@reactivecss/core` 0.10.0).
 * Rendered as `<style>{createReactiveCss(...)}</style>`, never imported as a `.css` file,
 * because Next's CSS pipeline can reject `:on()` / `:when()` selectors. Do not minify it.
 *
 * State lives on the card: `--cover` (bound to the select) and `--tried` (the user changed
 * the select once). `--now` is the visitor's clock, re-read every second.
 */

/** Two soft light spots over a diagonal gradient. Percentages and colours. */
export type WallpaperArt = {
    w1: string;
    h1: string;
    x1: string;
    y1: string;
    c1: string;
    w2: string;
    h2: string;
    x2: string;
    y2: string;
    c2: string;
    ang: string;
    c3: string;
    c4: string;
};

export type ReactiveWallpaperInput = {
    /** Value of the cover selected at first. */
    initial: string;
    covers: { value: string; art: WallpaperArt }[];
    /** Date pattern of the lock screen time, for example `HH:mm`. */
    timePattern: string;
    /** Date pattern of the lock screen date, for example `EEEE d MMMM`. */
    datePattern: string;
};

const str = (value: string) => JSON.stringify(value);

/** `--wallpaper-w1: 70%;` lines for one cover. */
export const artDeclarations = (art: WallpaperArt) =>
    Object.entries(art)
        .map(([key, val]) => `    --wallpaper-${key}: ${val};`)
        .join('\n');

export const createReactiveCss = ({
    initial,
    covers,
    timePattern,
    datePattern,
}: ReactiveWallpaperInput) => {
    const first = covers.find((c) => c.value === initial) ?? covers[0];
    const perCover = covers
        .map(
            (c) => `[data-wallpaper]:when(--cover == ${str(c.value)}) [data-part='lock'] {
${artDeclarations(c.art)}
}`,
        )
        .join('\n\n');

    return `
[data-wallpaper] {
    --cover: state(${str(first?.value ?? '')});
    --tried: state(false);
    --now: live(time(), 1s);
    --clock-time: format(--now, ${str(timePattern)});
    --clock-date: format(--now, ${str(datePattern)});
    --attr-data-tried: when(--tried, "yes", "no");
}

[data-wallpaper] select {
    bind: --cover;
}

[data-wallpaper] select:on(change) {
    --tried: set(true);
}

[data-wallpaper] [data-part='time'] {
    text: var(--clock-time);
}

[data-wallpaper] [data-part='date'] {
    text: var(--clock-date);
}

[data-wallpaper] [data-part='lock'] {
${first ? artDeclarations(first.art) : ''}
}

${perCover}
`;
};
