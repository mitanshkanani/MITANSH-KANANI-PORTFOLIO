import weights from "./weights.json" with { type: "json" };

/**
 * The forward pass of JavaCNNShaper, layer for layer: 8 filters of 3×3,
 * ReLU, 2×2 max pooling, one fully connected layer, softmax.
 *
 * weights.json was exported from the Java classes themselves, after training
 * them on generated shapes drawn to look hand-made. See scripts/train-shape-net.
 */

export const SIZE = 28;
export const FILTERS = 8;
export const POOLED = 13;
const KERNEL = 3;
const CONVOLVED = SIZE - KERNEL + 1;

export interface Reading {
  /** One 13×13 map per filter, after ReLU and pooling. */
  maps: Float32Array[];
  triangle: number;
  square: number;
}

export function classify(drawing: ArrayLike<number>): Reading {
  const input = centre(drawing);
  const maps: Float32Array[] = [];
  for (let f = 0; f < FILTERS; f++) {
    const kernel = weights.kernels[f];
    const convolved = new Float32Array(CONVOLVED * CONVOLVED);
    for (let y = 0; y < CONVOLVED; y++) {
      for (let x = 0; x < CONVOLVED; x++) {
        let sum = weights.kernelBias[f];
        for (let ky = 0; ky < KERNEL; ky++) {
          for (let kx = 0; kx < KERNEL; kx++) sum += input[(y + ky) * SIZE + x + kx] * kernel[ky * KERNEL + kx];
        }
        convolved[y * CONVOLVED + x] = Math.max(0, sum);
      }
    }
    const pooled = new Float32Array(POOLED * POOLED);
    for (let y = 0; y < POOLED; y++) {
      for (let x = 0; x < POOLED; x++) {
        const i = y * 2 * CONVOLVED + x * 2;
        pooled[y * POOLED + x] = Math.max(convolved[i], convolved[i + 1], convolved[i + CONVOLVED], convolved[i + CONVOLVED + 1]);
      }
    }
    maps.push(pooled);
  }

  const scores = weights.weights.map((row, c) => {
    let sum = weights.bias[c];
    maps.forEach((map, f) => map.forEach((v, i) => (sum += v * row[f * POOLED * POOLED + i])));
    return sum;
  });
  const triangle = 1 / (1 + Math.exp(scores[1] - scores[0]));
  return { maps, triangle, square: 1 - triangle };
}

/** Scale the ink so its longest side is 20px and put it in the middle, as in training. */
function centre(g: ArrayLike<number>): Float32Array {
  const out = new Float32Array(SIZE * SIZE);
  let x0 = SIZE, y0 = SIZE, x1 = -1, y1 = -1;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (g[y * SIZE + x] <= 0.1) continue;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x);
      y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
  }
  if (x1 < 0) return out;
  const scale = Math.max(x1 - x0 + 1, y1 - y0 + 1) / 20;
  const cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2;
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= SIZE || y >= SIZE ? 0 : g[y * SIZE + x]);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const sx = cx + (x + 0.5 - SIZE / 2) * scale - 0.5, sy = cy + (y + 0.5 - SIZE / 2) * scale - 0.5;
      const ix = Math.floor(sx), iy = Math.floor(sy), fx = sx - ix, fy = sy - iy;
      out[y * SIZE + x] =
        (at(ix, iy) * (1 - fx) + at(ix + 1, iy) * fx) * (1 - fy) + (at(ix, iy + 1) * (1 - fx) + at(ix + 1, iy + 1) * fx) * fy;
    }
  }
  return out;
}

/** Lay ink on the grid along a segment, in grid units. Same brush as the training shapes. */
export function stroke(grid: Float32Array, ax: number, ay: number, bx: number, by: number, radius = 1.05) {
  const dx = bx - ax, dy = by - ay, length = dx * dx + dy * dy;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const px = x + 0.5, py = y + 0.5;
      const t = length ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / length)) : 0;
      const ink = Math.max(0, Math.min(1, radius + 0.5 - Math.hypot(px - ax - t * dx, py - ay - t * dy)));
      const i = y * SIZE + x;
      if (ink > grid[i]) grid[i] = ink;
    }
  }
}

type Point = [number, number];

/** Slightly crooked on purpose, like a person drew them. */
export const EXAMPLES: Record<"triangle" | "square", Point[]> = {
  triangle: [[14.6, 5], [18.6, 13.4], [23.4, 22.2], [13.8, 21.6], [4.8, 22.6], [10, 13.2], [14.2, 5.6]],
  square: [[6.2, 6.8], [14, 6], [22, 6.6], [21.4, 14], [22.2, 22], [13.6, 21.5], [5.6, 22.3], [6.4, 14], [5.9, 7.2]],
};

export function drawPath(points: Point[]): Float32Array {
  const grid = new Float32Array(SIZE * SIZE);
  for (let i = 1; i < points.length; i++) stroke(grid, ...points[i - 1], ...points[i]);
  return grid;
}
