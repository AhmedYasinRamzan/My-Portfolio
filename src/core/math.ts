export type EaseFn = (t: number) => number;

export function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

export function saturate(v: number): number {
  return clamp(v, 0, 1);
}

export function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function linearstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  return saturate((x - edge0) / (edge1 - edge0));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = linearstep(edge0, edge1, x);
  return t * t * (3 - 2 * t);
}

export function unclampedFit(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  ease?: EaseFn
): number {
  if (inMax === inMin) return outMin;
  let t = (v - inMin) / (inMax - inMin);
  if (ease) t = ease(t);
  return outMin + t * (outMax - outMin);
}

export function fit(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  ease?: EaseFn
): number {
  if (inMax === inMin) return outMin;
  let t = saturate((v - inMin) / (inMax - inMin));
  if (ease) t = ease(t);
  return outMin + t * (outMax - outMin);
}

/* Standard Penner Easings */
export const ease = {
  linear: (t: number): number => t,

  quadInOut: (t: number): number =>
    t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,

  cubicIn: (t: number): number => t * t * t,

  cubicOut: (t: number): number => 1 - Math.pow(1 - t, 3),

  cubicInOut: (t: number): number =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,

  quintInOut: (t: number): number =>
    t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2,

  sineOut: (t: number): number => Math.sin((t * Math.PI) / 2),

  expoOut: (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),

  expoInOut: (t: number): number => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return t < 0.5
      ? Math.pow(2, 20 * t - 10) / 2
      : (2 - Math.pow(2, -20 * t + 10)) / 2;
  },

  backOut: (t: number): number => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
} as const;

/* Seeded PRNG (xmur3 string hash -> sfc32) for stable per-char randomness across resizes */
function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  };
}

export function createSeededRandom(seed: string): () => number {
  const hash = xmur3(seed);
  let a = hash();
  let b = hash();
  let c = hash();
  let d = hash();
  return () => {
    a |= 0;
    b |= 0;
    c |= 0;
    d |= 0;
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
}

/* Second-Order Dynamics (stable-timestep version) */
export class SecondOrderDynamics {
  private xp: number;
  private y: number;
  private yd: number;
  private readonly k1: number;
  private readonly k2: number;
  private readonly k3: number;

  constructor(f = 1.35, z = 0.5, r = 1.25, x0 = 0) {
    this.k1 = z / (Math.PI * f);
    this.k2 = 1 / ((2 * Math.PI * f) * (2 * Math.PI * f));
    this.k3 = (r * z) / (2 * Math.PI * f);
    this.xp = x0;
    this.y = x0;
    this.yd = 0;
  }

  reset(x0: number): void {
    this.xp = x0;
    this.y = x0;
    this.yd = 0;
  }

  update(dt: number, x: number, xd?: number): number {
    if (dt <= 0) return this.y;
    const vel = xd !== undefined ? xd : (x - this.xp) / dt;
    this.xp = x;
    const k2Stable = Math.max(
      this.k2,
      (dt * dt) / 2 + (dt * this.k1) / 2,
      dt * this.k1
    );
    this.y = this.y + dt * this.yd;
    this.yd =
      this.yd +
      (dt * (x + this.k3 * vel - this.y - this.k1 * this.yd)) / k2Stable;
    return this.y;
  }

  get value(): number {
    return this.y;
  }
}
