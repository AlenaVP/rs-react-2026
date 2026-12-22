// URL values are always strings (or missing): turn one into a positive integer, or null if it isn't one.
export function parsePositiveInt(value: string | null | undefined): number | null {
  if (!value) {
    return null;
  }
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
}
