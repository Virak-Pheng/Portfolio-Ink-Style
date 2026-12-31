/** Shared between the ink canvas (which feels the pointer and scroll) and the scarf. */
export const wind = { gust: 0 };

/** Outline of one ribbon of the scarf at time `t`. */
export function ribbon(t: number, x0: number, y0: number, length: number, width: number, phase: number, lift: number) {
  const n = 34;
  const top: [number, number][] = [];
  const bottom: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const k = u * u * 0.6 + u * 0.4;
    const x = x0 + u * length;
    const y =
      y0 + lift * u +
      Math.sin(u * 6.2 - t * 2.6 + phase) * (16 + 62 * k) * (0.75 + wind.gust * 0.7) +
      Math.sin(u * 13 - t * 4.1 + phase) * 9 * k;
    const h =
      width * (0.55 + 0.6 * Math.sin(Math.min(1, u * 1.5 + 0.2) * 2.6)) *
      (1 - u ** 4 * 0.72) * (0.86 + 0.14 * Math.sin(i * 2.7));
    top.push([x, y - h]);
    bottom.push([x + Math.sin(i * 1.9) * 2, y + h * (0.9 + 0.1 * Math.sin(i * 3.3))]);
  }
  const xy = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const e = top[n];
  const f = bottom[n];
  const torn = [[e[0] + 40, e[1] - 4], [e[0] + 12, (e[1] + f[1]) / 2], [f[0] + 30, f[1] + 12]] as [number, number][];
  return `M${top.map(xy).join("L")}L${torn.map(xy).join("L")}L${bottom.reverse().map(xy).join("L")}Z`;
}
