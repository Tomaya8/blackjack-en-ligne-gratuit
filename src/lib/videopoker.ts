import type { Card } from "./blackjack";

/** Vidéo poker « Jacks or Better » 9/6 : une carte est un entier, rang = c % 13 (0 = 2, 12 = As), symbole = c / 13. */
const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "V", "D", "R", "A"];
const SUITS: Card["suit"][] = ["♠", "♥", "♦", "♣"];

export const START_CREDITS = 200;
export const MAX_BET = 5;
/** Gains pour un crédit misé, du plus faible au plus fort. La quinte royale paie 800 avec cinq crédits. */
export const PAYS: { name: string; pay: number }[] = [
  { name: "Rien", pay: 0 },
  { name: "Paire de valets ou mieux", pay: 1 },
  { name: "Double paire", pay: 2 },
  { name: "Brelan", pay: 3 },
  { name: "Suite", pay: 4 },
  { name: "Couleur", pay: 6 },
  { name: "Full", pay: 9 },
  { name: "Carré", pay: 25 },
  { name: "Quinte flush", pay: 50 },
  { name: "Quinte royale", pay: 250 },
];
const ROYAL = 9;

export const toCard = (c: number): Card => ({ rank: RANKS[c % 13], suit: SUITS[Math.floor(c / 13)] });

export function payFor(category: number, bet: number): number {
  return category === ROYAL && bet === MAX_BET ? 800 * bet : PAYS[category].pay * bet;
}

export function shuffled(): number[] {
  const deck = Array.from({ length: 52 }, (_, i) => i);
  for (let i = 51; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

/** Indice de la combinaison dans PAYS. */
export function evaluate(a: number, b: number, c: number, d: number, e: number): number {
  const ra = a % 13, rb = b % 13, rc = c % 13, rd = d % 13, re = e % 13;
  const mask = (1 << ra) | (1 << rb) | (1 << rc) | (1 << rd) | (1 << re);
  let bits = 0;
  for (let m = mask; m; m &= m - 1) bits++;
  if (bits === 5) {
    const s = (a / 13) | 0;
    const flush = s === ((b / 13) | 0) && s === ((c / 13) | 0) && s === ((d / 13) | 0) && s === ((e / 13) | 0);
    // 0x100f : la suite A-2-3-4-5, où l'As compte 1.
    const straight = mask / (mask & -mask) === 31 || mask === 0x100f;
    if (straight && flush) return mask === 0x1f00 ? ROYAL : 8;
    return flush ? 5 : straight ? 4 : 0;
  }
  // Nombre de paires de cartes égales : 1 paire, 2 double paire, 3 brelan, 4 full, 6 carré.
  const same =
    +(ra === rb) + +(ra === rc) + +(ra === rd) + +(ra === re) + +(rb === rc) + +(rb === rd) + +(rb === re) + +(rc === rd) + +(rc === re) + +(rd === re);
  if (same === 6) return 7;
  if (same === 4) return 6;
  if (same === 3) return 3;
  if (same === 2) return 2;
  const rank = ra === rb || ra === rc || ra === rd || ra === re ? ra : rb === rc || rb === rd || rb === re ? rb : rc === rd || rc === re ? rc : rd;
  return rank >= 9 ? 1 : 0;
}

/** Gain moyen, par crédit misé, si l'on garde les cartes du masque (bit i = carte i). */
export function holdValue(hand: number[], hold: number, bet = MAX_BET): number {
  const table = PAYS.map((_, i) => payFor(i, bet) / bet);
  const kept = hand.filter((_, i) => hold & (1 << i));
  const rest = Array.from({ length: 52 }, (_, i) => i).filter((c) => !hand.includes(c));
  const cards = [...kept, 0, 0, 0, 0, 0];
  let sum = 0;
  let count = 0;
  const draw = (slot: number, from: number) => {
    if (slot === 5) {
      sum += table[evaluate(cards[0], cards[1], cards[2], cards[3], cards[4])];
      count++;
      return;
    }
    for (let i = from; i < rest.length; i++) {
      cards[slot] = rest[i];
      draw(slot + 1, i + 1);
    }
  };
  draw(kept.length, 0);
  return sum / count;
}

/** Tirer cinq cartes neuves rapporte presque toujours la même chose : cette moyenne évite 1,5 million de tirages. */
const REDRAW = 0.36;

export function bestHold(hand: number[], bet: number): { hold: number; value: number } {
  let best = { hold: 0, value: REDRAW };
  for (let hold = 1; hold < 32; hold++) {
    const value = holdValue(hand, hold, bet);
    if (value > best.value + 1e-9) best = { hold, value };
  }
  return best;
}
