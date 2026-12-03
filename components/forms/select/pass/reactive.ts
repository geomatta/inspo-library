import type { PassLabels, PassSeat } from './index';

type Input = {
    seats: PassSeat[];
    windowColumns: string[];
    defaultValue: string;
    labels: PassLabels;
};

const q = (text: string) => JSON.stringify(text);

/** `--seat == "10A" or --seat == "10D" ...` for the seats that pass `test`. */
const anyOf = (seats: PassSeat[], test: (seat: PassSeat) => boolean) => {
    const list = seats.filter(test).map((seat) => `--seat == ${q(seat.value)}`);
    return list.length > 0 ? list.join(' or ') : '--seat == ""';
};

/**
 * Reactive CSS rules for the Pass card (`@reactivecss/core`). Rendered in a `<style>` tag.
 * The chosen seat is one state on the card. Everything below reacts to it.
 */
export const buildReactiveCss = ({ seats, windowColumns, defaultValue, labels }: Input) => {
    const windowSeats = anyOf(seats, (seat) => windowColumns.includes(seat.value.slice(-1)));
    const exitSeats = anyOf(seats, (seat) => Boolean(seat.exit));

    return `
[data-pass] {
    --seat: state(${q(defaultValue)});
}

[data-pass] [data-part='seats']:on(change) {
    --seat: set(event(value));
}

[data-pass] [data-part='kind'] {
    content: when(${windowSeats}, ${q(labels.window)}, ${q(labels.aisle)});
}

[data-pass] [data-part='extra'] {
    content: when(${exitSeats}, ${q(labels.exit)}, ${q(labels.free)});
}

@media (prefers-reduced-motion: no-preference) {
    [data-pass]:changed(--seat) [data-part='facts'] dd {
        animation: pass-swap-in 320ms var(--ps-ease) 1;
    }
}
`;
};
