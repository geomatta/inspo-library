/** Limits `value` to the range min..max. */
export const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);
