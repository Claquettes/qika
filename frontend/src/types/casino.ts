export type CasinoGame = 'ROULETTE' | 'BLACKJACK' | 'PLINKO' | 'SLOTS'

export type Card = { s: string; v: string }

type Base = {
  multiplier: number
  dollarsWon: number
  chipsBalance: number
  dollarsBalance: number
}

export type RoulettePlayResult = Base & {
  number: number
  color: 'red' | 'black' | 'green'
  selection: string
}

export type BlackjackPlayResult = Base & {
  playerCards: Card[]
  dealerCards: Card[]
  playerTotal: number
  dealerTotal: number
  pBust: boolean
  dBust: boolean
  pBJ: boolean
}

export type PlinkoPlayResult = Base & {
  path: string[]
  slot: number
}

export type SlotsPlayResult = Base & {
  roll: string[]
}

export type PlayResult =
  | RoulettePlayResult
  | BlackjackPlayResult
  | PlinkoPlayResult
  | SlotsPlayResult
