import { parsePositiveInt } from './parse-positive-int';

describe('parsePositiveInt', () => {
  it.each([
    ['1', 1],
    ['42', 42],
    ['007', 7],
  ])('parses %s as %i', (value, expected) => {
    expect(parsePositiveInt(value)).toBe(expected);
  });

  it.each(['abc', '0', '-1', '2.5', '', null, undefined])('returns null for %s', (value) => {
    expect(parsePositiveInt(value)).toBeNull();
  });
});
