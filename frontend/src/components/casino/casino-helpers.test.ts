import {
  WHEEL_ORDER,
  WHEEL_STEP,
  colAfterPrefix,
  pegXY,
  slotLandingXY,
  wheelIndexOf,
  wheelRotationDelta,
} from './casino-helpers'

describe('colAfterPrefix', () => {
  it('compte les R dans un préfixe', () => {
    expect(colAfterPrefix(['L', 'R', 'R', 'L'], 4)).toBe(2)
    expect(colAfterPrefix(['L', 'R', 'R', 'L'], 2)).toBe(1)
    expect(colAfterPrefix([], 5)).toBe(0)
  })

  it('clampe à la longueur du tableau', () => {
    expect(colAfterPrefix(['R', 'R'], 10)).toBe(2)
  })
})

describe('pegXY / slotLandingXY', () => {
  it('place les pegs symétriquement autour du centre', () => {
    const a = pegXY(0, 0)
    const b = pegXY(0, 1)
    expect((a.x + b.x) / 2).toBeCloseTo(110) // centre du VB 220
    expect(a.y).toBe(26)
  })

  it('descend en y à chaque rangée', () => {
    expect(pegXY(0, 0).y).toBeLessThan(pegXY(1, 0).y)
  })

  it('place le slot dans la zone basse', () => {
    const land = slotLandingXY(3)
    expect(land.y).toBe(260 - 22)
    expect(land.x).toBeGreaterThan(0)
    expect(land.x).toBeLessThan(220)
  })
})

describe('wheelRotationDelta', () => {
  it('retourne une rotation positive', () => {
    const delta = wheelRotationDelta(0, 5, () => 0)
    expect(delta).toBeGreaterThan(0)
  })

  it('amène la case cible sous le pointeur du haut (modulo 360)', () => {
    const winIndex = 7
    const delta = wheelRotationDelta(0, winIndex, () => 0)
    const finalAngle = (delta % 360 + 360) % 360
    // Le pointeur est en haut (12h) ; pour que la case winIndex tombe dessus,
    // la rotation finale doit aligner -(winIndex + 0.5) * step modulo 360.
    const expected = (((-(winIndex + 0.5) * WHEEL_STEP) % 360) + 360) % 360
    expect(finalAngle).toBeCloseTo(expected, 5)
  })

  it('ajoute au moins 5 tours complets', () => {
    const delta = wheelRotationDelta(0, 0, () => 0)
    expect(delta).toBeGreaterThanOrEqual(5 * 360)
  })

  it('respecte la rotation précédente (delta toujours positif)', () => {
    const prev = 1234
    const delta = wheelRotationDelta(prev, 12, () => 0.5)
    expect(delta).toBeGreaterThan(0)
  })
})

describe('wheelIndexOf', () => {
  it('retrouve l’index du nombre dans l’ordre européen', () => {
    expect(wheelIndexOf(0)).toBe(0)
    expect(wheelIndexOf(32)).toBe(1)
    expect(wheelIndexOf(26)).toBe(WHEEL_ORDER.length - 1)
  })

  it('renvoie 0 si nombre inconnu', () => {
    expect(wheelIndexOf(99)).toBe(0)
  })
})
