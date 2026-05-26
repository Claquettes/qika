export const PLINKO_ROWS = 6
export const PLINKO_MULTS = [5, 2, 0.5, 0, 0.5, 2, 5] as const
export const PLINKO_VB = { w: 220, h: 260 }

/** Nombre de "R" dans les `len` premiers pas du chemin. */
export function colAfterPrefix(path: string[], len: number): number {
  let c = 0
  for (let i = 0; i < len && i < path.length; i++) {
    if (path[i] === 'R') c++
  }
  return c
}

export function pegXY(row: number, col: number, vb = PLINKO_VB): { x: number; y: number } {
  const pegs = row + 2
  const x = vb.w / 2 + (col - (pegs - 1) / 2) * 22
  const y = 26 + row * 30
  return { x, y }
}

export function slotLandingXY(slot: number, slotsCount = PLINKO_MULTS.length, vb = PLINKO_VB) {
  const slotW = (vb.w - 24) / slotsCount
  const x = 12 + slot * slotW + slotW / 2
  const y = vb.h - 22
  return { x, y }
}

/** Ordre européen sur la roue, 37 cases. */
export const WHEEL_ORDER = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24,
  16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
] as const

export const WHEEL_STEP = 360 / WHEEL_ORDER.length

/**
 * Calcule le delta de rotation (en degrés, toujours positif) à ajouter
 * à `prev` pour amener la case d'index `winIndex` sous le pointeur du haut.
 * Inclut entre 5 et 7 tours complets pour l'effet visuel.
 */
export function wheelRotationDelta(
  prev: number,
  winIndex: number,
  randomFn: () => number = Math.random,
): number {
  const targetRem = (((-(winIndex + 0.5) * WHEEL_STEP) % 360) + 360) % 360
  const prevRem = ((prev % 360) + 360) % 360
  const delta = (targetRem - prevRem + 360) % 360
  const spins = 5 + Math.floor(randomFn() * 3)
  return spins * 360 + delta
}

export function wheelIndexOf(number: number): number {
  const i = WHEEL_ORDER.findIndex((x) => x === number)
  return i >= 0 ? i : 0
}
