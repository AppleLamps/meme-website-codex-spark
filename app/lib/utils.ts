export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const classNames = (...values: Array<string | false | null | undefined>): string =>
  values.filter(Boolean).join(' ');
