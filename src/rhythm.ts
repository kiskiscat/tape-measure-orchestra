export function analyse(taps: number[]) {
  if (taps.length < 2) return null;
  const offsets = taps.map((t) => t - taps[0]);
  const gaps = offsets
    .slice(1)
    .map((t, i) => t - offsets[i])
    .sort((a, b) => a - b);
  const mid = Math.floor(gaps.length / 2);
  const beat = gaps.length % 2 ? gaps[mid] : (gaps[mid - 1] + gaps[mid]) / 2;
  if (beat <= 0) return null;
  const grid = offsets.map((_, i) => i * beat);
  return { offsets, grid, beat, errors: offsets.map((t, i) => Math.round(t - grid[i])) };
}
