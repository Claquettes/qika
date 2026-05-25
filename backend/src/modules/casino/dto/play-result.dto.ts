export type Card = { s: string; v: string };

type PlayResultBase = {
  multiplier: number;
  dollarsWon: number;
  chipsBalance: number;
  dollarsBalance: number;
};

export type RouletteResultPayload = {
  number: number;
  color: 'red' | 'black' | 'green';
  selection: string;
};

export type BlackjackResultPayload = {
  playerCards: Card[];
  dealerCards: Card[];
  playerTotal: number;
  dealerTotal: number;
  pBust: boolean;
  dBust: boolean;
  pBJ: boolean;
};

export type PlinkoResultPayload = {
  path: string[];
  slot: number;
};

export type SlotsResultPayload = {
  roll: string[];
};

export type PlayResultDto = PlayResultBase &
  (
    | RouletteResultPayload
    | BlackjackResultPayload
    | PlinkoResultPayload
    | SlotsResultPayload
  );
