/**
 * Reactive CSS rules for the meeting rooms card (runtime: `@reactivecss/core`, see ../_shared).
 * Kept in strings, not a .css file, so Next's CSS pipeline never sees `:when()`.
 *
 * State lives on the card (`[data-meeting-rooms]`). Everything inside reads it.
 *   --rooms-now  the real clock, refreshed every 10 s
 *   --rooms-m    the minute of the hour, derived from --rooms-now
 *
 * The per-room rules depend on the room data, so `buildReactiveCss(rooms)` writes them.
 * For every slot of a room it writes one rule for the status text. For every room that
 * has a busy slot it writes one rule that sets `disabled` on the option.
 */
import type { Room, RoomSlot } from './index';

export const baseReactiveCss = `
[data-meeting-rooms] {
    --rooms-now: live(time(), 10s);
    --rooms-m: format(--rooms-now, "m");
}
`;

/** Ids end up inside a CSS selector: keep letters, digits, dash and underscore. */
const safeId = (id: string) => id.replace(/[^\w-]/g, '');
/** Text ends up inside a CSS string and a date pattern: no backslash or double quote, '' for '. */
const safeText = (text: string) => text.replace(/[\\"]/g, '');
const patternText = (text: string) => safeText(text).replace(/'/g, "''");

const slotCondition = (slot: RoomSlot) =>
    `--rooms-m >= ${slot.from ?? 0} and --rooms-m < ${slot.to ?? 60}`;

const slotText = (slot: RoomSlot) => {
    if (!slot.until) return `"${safeText(slot.label)}"`;
    const { hoursAhead, minute } = slot.until;
    const at = hoursAhead > 0 ? `--rooms-now + ${hoursAhead * 3600}s` : '--rooms-now';
    const mm = String(minute).padStart(2, '0');
    return `format(${at}, "'${patternText(slot.label)} 'HH':${mm}'")`;
};

export const buildReactiveCss = (rooms: Room[]) => {
    const rules = rooms.flatMap((room) => {
        const id = safeId(room.id);
        const text = room.slots.map(
            (slot) => `
[data-meeting-rooms]:when(${slotCondition(slot)}) [data-part='st'][data-room='${id}'] {
    text: ${slotText(slot)};
}
`,
        );
        const busy = room.slots.filter((slot) => slot.busy);
        if (busy.length === 0) return text;
        const condition = busy.map((slot) => `(${slotCondition(slot)})`).join(' or ');
        return [
            ...text,
            `
[data-meeting-rooms] [data-part='plan'] option[value='${id}'] {
    --attr-disabled: when(${condition}, true, false);
}
`,
        ];
    });
    return baseReactiveCss + rules.join('');
};
