import { chartCode, type RuleSet } from "./charts";

export type Card = { rank: string; suit: "♠" | "♥" | "♦" | "♣" };
export type Move = "T" | "R" | "D" | "Sp" | "Ab";
export type GameRules = "fr" | "us";

export const MOVE_LABELS: Record<Move, string> = {
  T: "Tirer",
  R: "Rester",
  D: "Doubler",
  Sp: "Séparer",
  Ab: "Abandonner",
};

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "V", "D", "R"];
const SUITS: Card["suit"][] = ["♠", "♥", "♦", "♣"];
const DECKS = 6;
/** Par emplacement, séparations comprises. */
const MAX_HANDS = 4;

type Random = () => number;

function secureRandom(): number {
  const buffer = new Uint32Array(1);
  crypto.getRandomValues(buffer);
  return buffer[0] / 0x100000000;
}

/** Générateur déterministe : la même date donne le même sabot à tout le monde. */
export function seededRandom(seed: string): Random {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 0x100000000;
  };
}

export function createShoe(random: Random = secureRandom): Card[] {
  const shoe: Card[] = [];
  for (let d = 0; d < DECKS; d++) {
    for (const suit of SUITS) for (const rank of RANKS) shoe.push({ rank, suit });
  }
  for (let i = shoe.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shoe[i], shoe[j]] = [shoe[j], shoe[i]];
  }
  return shoe;
}

export function cardValue(card: Card): number {
  if (card.rank === "A") return 11;
  return ["10", "V", "D", "R"].includes(card.rank) ? 10 : Number(card.rank);
}

export function handTotal(cards: Card[]): { total: number; soft: boolean } {
  let total = cards.reduce((sum, card) => sum + cardValue(card), 0);
  let aces = cards.filter((card) => card.rank === "A").length;
  while (total > 21 && aces > 0) {
    total -= 10;
    aces--;
  }
  return { total, soft: aces > 0 };
}

export function isBlackjack(cards: Card[]): boolean {
  return cards.length === 2 && handTotal(cards).total === 21;
}

export type Hand = {
  /** Emplacement de la table : les mains d'une même séparation partagent le même. */
  seat: number;
  cards: Card[];
  bet: number;
  done: boolean;
  /** Main issue d'une séparation : 21 en deux cartes n'y est pas un blackjack. */
  fromSplit: boolean;
  surrendered?: boolean;
  /** Montant rendu au joueur, mise comprise. */
  payout?: number;
  result?: string;
};

export type Round = {
  rules: GameRules;
  dealer: Card[];
  hands: Hand[];
  active: number;
  phase: "insurance" | "play" | "over";
  insurance: number;
  insurancePayout: number;
};

export function available(round: Round, chips: number): Record<Move, boolean> {
  const hand = round.hands[round.active];
  const play = round.phase === "play" && !!hand;
  const firstMove = play && hand.cards.length === 2;
  const canPay = play && chips >= hand.bet;
  return {
    T: play,
    R: play,
    D: firstMove && canPay,
    Sp:
      firstMove &&
      canPay &&
      round.hands.filter((h) => h.seat === hand.seat).length < MAX_HANDS &&
      cardValue(hand.cards[0]) === cardValue(hand.cards[1]),
    Ab: firstMove && round.rules === "us" && !hand.fromSplit,
  };
}

export function advise(round: Round, chips: number): Move {
  const hand = round.hands[round.active];
  const can = available(round, chips);
  const up = cardValue(round.dealer[0]);
  const { total, soft } = handTotal(hand.cards);
  const code = chartCode(round.rules, { total, soft, pair: can.Sp ? cardValue(hand.cards[0]) : undefined }, up);
  if (code === "D") return can.D ? "D" : "T";
  if (code === "Dr") return can.D ? "D" : "R";
  if (code === "Ab") return can.Ab ? "Ab" : "T";
  if (code === "Ar") return can.Ab ? "Ab" : "R";
  return code;
}

function finish(round: Round, draw: () => Card): Round {
  const dealer = [...round.dealer];
  const waiting = round.hands.filter((hand) => !hand.surrendered && handTotal(hand.cards).total <= 21);
  const natural = (hand: Hand) => !hand.fromSplit && isBlackjack(hand.cards);
  const up = cardValue(dealer[0]);
  // Avec un blackjack du joueur, le croupier ne montre sa 2e carte que s'il peut l'égaler.
  const needsSecond = round.insurance > 0 || waiting.some((hand) => !natural(hand) || up >= 10);
  if (dealer.length === 1 && needsSecond) dealer.push(draw());
  if (waiting.some((hand) => !natural(hand))) {
    for (;;) {
      const { total, soft } = handTotal(dealer);
      if (total > 17 || (total === 17 && !(soft && round.rules === "us"))) break;
      dealer.push(draw());
    }
  }

  const dealerTotal = handTotal(dealer).total;
  const dealerBlackjack = isBlackjack(dealer);
  const hands = round.hands.map((hand): Hand => {
    const { total } = handTotal(hand.cards);
    const settle = (payout: number, result: string) => ({ ...hand, done: true, payout, result });
    if (hand.surrendered) return settle(hand.bet / 2, "Abandon");
    if (total > 21) return settle(0, "Sauté");
    if (natural(hand)) return dealerBlackjack ? settle(hand.bet, "Égalité") : settle(hand.bet * 2.5, "Blackjack !");
    if (dealerBlackjack) return settle(0, "Blackjack du croupier");
    if (dealerTotal > 21 || total > dealerTotal) return settle(hand.bet * 2, "Gagné");
    if (total === dealerTotal) return settle(hand.bet, "Égalité");
    return settle(0, "Perdu");
  });
  return {
    ...round,
    dealer,
    hands,
    phase: "over",
    insurancePayout: dealerBlackjack ? round.insurance * 3 : 0,
  };
}

function afterInsurance(round: Round, draw: () => Card): Round {
  const peeked = round.rules === "us" && isBlackjack(round.dealer);
  const active = round.hands.findIndex((hand) => !hand.done);
  if (peeked || active === -1) return finish(round, draw);
  return { ...round, phase: "play", active };
}

/** `bets` : une mise par emplacement, 0 pour un emplacement vide. */
export function startRound(rules: GameRules, bets: number[], draw: () => Card): Round {
  const seats = bets.flatMap((bet, seat) => (bet > 0 ? [{ seat, bet }] : []));
  const first = seats.map(() => draw());
  const dealer = [draw()];
  const second = seats.map(() => draw());
  if (rules === "us") dealer.push(draw());
  const round: Round = {
    rules,
    dealer,
    hands: seats.map(({ seat, bet }, i) => {
      const cards = [first[i], second[i]];
      return { seat, cards, bet, done: isBlackjack(cards), fromSplit: false };
    }),
    active: 0,
    phase: "insurance",
    insurance: 0,
    insurancePayout: 0,
  };
  return dealer[0].rank === "A" ? round : afterInsurance(round, draw);
}

/** L'assurance couvre toutes les mains de la table. */
export function insuranceCost(round: Round): number {
  return round.hands.reduce((sum, hand) => sum + hand.bet, 0) / 2;
}

export function decideInsurance(round: Round, take: boolean, draw: () => Card): Round {
  return afterInsurance({ ...round, insurance: take ? insuranceCost(round) : 0 }, draw);
}

/** Joue un coup. `cost` est la mise supplémentaire à retirer des jetons. */
export function act(round: Round, move: Move, draw: () => Card): { round: Round; cost: number } {
  const hands = [...round.hands];
  const hand = hands[round.active];
  let cost = 0;
  if (move === "R") {
    hands[round.active] = { ...hand, done: true };
  } else if (move === "Ab") {
    hands[round.active] = { ...hand, done: true, surrendered: true };
  } else if (move === "Sp") {
    cost = hand.bet;
    const aces = hand.cards[0].rank === "A";
    const pair = hand.cards.map((card): Hand => {
      const cards = [card, draw()];
      return { seat: hand.seat, cards, bet: hand.bet, done: aces || handTotal(cards).total === 21, fromSplit: true };
    });
    hands.splice(round.active, 1, ...pair);
  } else {
    const cards = [...hand.cards, draw()];
    if (move === "D") cost = hand.bet;
    hands[round.active] = {
      ...hand,
      cards,
      bet: hand.bet + cost,
      done: move === "D" || handTotal(cards).total >= 21,
    };
  }
  const next = { ...round, hands };
  const active = hands.findIndex((h) => !h.done);
  return { round: active === -1 ? finish(next, draw) : { ...next, active }, cost };
}
