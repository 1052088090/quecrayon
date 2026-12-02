/**
 * Deterministic seeded PRNG (Mulberry32) so each component's hand-drawn outline
 * remains stable across re-renders without random jitter.
 */
export function createSeededRandom(seed: number): () => number {
  let a = seed | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashString(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h) || 1
}

/**
 * Generates an organic hand-drawn rounded rectangle SVG path sized to exact pixel dimensions.
 */
export function buildHandRectPath(
  w: number,
  h: number,
  r: number,
  seed: number,
  wobbleAmp = 1.9,
  pad = 4
): string {
  const rand = createSeededRandom(seed)
  const x0 = pad
  const y0 = pad
  const x1 = w + pad
  const y1 = h + pad
  const rr = Math.min(r, w / 2.2, h / 2.2)
  const j = () => (rand() - 0.5) * wobbleAmp

  return [
    `M ${(x0 + rr + j() * 0.35).toFixed(2)} ${(y0 + j() * 0.35).toFixed(2)}`,
    `Q ${((x0 + x1) / 2 + j()).toFixed(2)} ${(y0 + j() * 0.85).toFixed(2)} ${(x1 - rr + j() * 0.35).toFixed(2)} ${(y0 + j() * 0.35).toFixed(2)}`,
    `Q ${(x1 + j() * 0.3).toFixed(2)} ${(y0 + j() * 0.3).toFixed(2)} ${(x1 + j() * 0.35).toFixed(2)} ${(y0 + rr + j() * 0.35).toFixed(2)}`,
    `Q ${(x1 + j() * 0.85).toFixed(2)} ${((y0 + y1) / 2 + j()).toFixed(2)} ${(x1 + j() * 0.35).toFixed(2)} ${(y1 - rr + j() * 0.35).toFixed(2)}`,
    `Q ${(x1 + j() * 0.3).toFixed(2)} ${(y1 + j() * 0.3).toFixed(2)} ${(x1 - rr + j() * 0.35).toFixed(2)} ${(y1 + j() * 0.35).toFixed(2)}`,
    `Q ${((x0 + x1) / 2 + j()).toFixed(2)} ${(y1 + j() * 0.85).toFixed(2)} ${(x0 + rr + j() * 0.35).toFixed(2)} ${(y1 + j() * 0.35).toFixed(2)}`,
    `Q ${(x0 + j() * 0.3).toFixed(2)} ${(y1 + j() * 0.3).toFixed(2)} ${(x0 + j() * 0.35).toFixed(2)} ${(y1 - rr + j() * 0.35).toFixed(2)}`,
    `Q ${(x0 + j() * 0.85).toFixed(2)} ${((y0 + y1) / 2 + j()).toFixed(2)} ${(x0 + j() * 0.35).toFixed(2)} ${(y0 + rr + j() * 0.35).toFixed(2)}`,
    `Q ${(x0 + j() * 0.3).toFixed(2)} ${(y0 + j() * 0.3).toFixed(2)} ${(x0 + rr + j() * 0.35).toFixed(2)} ${(y0 + j() * 0.35).toFixed(2)}`,
    'Z'
  ].join(' ')
}
