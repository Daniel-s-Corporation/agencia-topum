// Deterministic mountain silhouettes, so server and client render the same paths.

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type RidgeOptions = {
  seed: number;
  width: number;
  height: number;
  /** y of the ridge's average line */
  base: number;
  /** maximum peak height above base */
  amplitude: number;
  peaks: number;
  /** forces a summit at [x, y] */
  summit?: [number, number];
  /** only the ridge line, not a filled silhouette */
  open?: boolean;
  /** straight segments between peaks instead of rounded ones */
  sharp?: boolean;
};

export type RidgePoint = [number, number];

/** The ridge's vertices, left to right, so callers can reshape them live. */
export function ridgePoints({ seed, width, base, amplitude, peaks, summit }: RidgeOptions): RidgePoint[] {
  const rand = mulberry32(seed);
  const step = width / peaks;
  const pts: [number, number][] = [[-20, base + amplitude * 0.2]];
  for (let i = 0; i <= peaks; i++) {
    const x = i * step + (rand() - 0.5) * step * 0.5;
    const peakY = base - amplitude * (0.35 + rand() * 0.65);
    const valleyY = base - amplitude * rand() * 0.25;
    pts.push([x, peakY], [x + step * (0.45 + rand() * 0.15), valleyY]);
  }
  pts.push([width + 20, base]);

  let list = pts;
  if (summit) {
    const [sx, sy] = summit;
    const spread = Math.max(220, (base - sy) * 1.05);
    list = pts.filter(([x]) => Math.abs(x - sx) > spread);
    list.push(
      [sx - spread * 0.55, base - (base - sy) * 0.42],
      [sx - spread * 0.32, base - (base - sy) * 0.36],
      [sx - 24, sy + 6],
      [sx + 24, sy + 6],
      [sx + spread * 0.38, base - (base - sy) * 0.55],
      [sx + spread * 0.6, base - (base - sy) * 0.3],
    );
    list.sort((a, b) => a[0] - b[0]);
  }
  return list;
}

/** Path through ridge points: an open line, or a silhouette closed at `height`. */
export function pointsToPath(
  list: RidgePoint[],
  { height, open, sharp }: { height: number; open?: boolean; sharp?: boolean },
) {
  // Slightly rounded corners keep the echo of the logo's soft peaks.
  let d = open
    ? `M${list[0][0]} ${list[0][1].toFixed(1)}`
    : `M${list[0][0]} ${height}L${list[0][0]} ${list[0][1].toFixed(1)}`;
  for (let i = 1; i < list.length; i++) {
    const [x0, y0] = list[i - 1];
    const [x1, y1] = list[i];
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2;
    d += sharp
      ? `L${x1.toFixed(1)} ${y1.toFixed(1)}`
      : `Q${x0.toFixed(1)} ${y0.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = list[list.length - 1];
  d += `L${last[0]} ${last[1].toFixed(1)}`;
  if (!open) d += `L${last[0]} ${height}Z`;
  return d;
}

/** A closed silhouette: jagged ridge on top, filled down to the bottom edge. */
export function ridgePath(options: RidgeOptions) {
  return pointsToPath(ridgePoints(options), options);
}
