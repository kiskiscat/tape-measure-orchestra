import { expect, it } from 'vitest';
import { analyse } from '../src/rhythm';
it('requires at least two distinct taps', () => {
  expect(analyse([20])).toBeNull();
  expect(analyse([20, 20])).toBeNull();
});
it('uses the median interval as a stable pulse', () =>
  expect(analyse([100, 300, 530, 730])?.errors).toEqual([0, 0, 30, 30]));
