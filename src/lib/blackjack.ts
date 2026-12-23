export type Card = { rank: string; suit: "♠" | "♥" | "♦" | "♣" };
export type Move = "T" | "R" | "D" | "Sp";

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "V", "D", "R"];
const SUITS: Card["suit"][] = ["♠", "♥", "♦", "♣"];
const DECKS = 6;

function randomInt(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % max;
}

export function createShoe(): Card[] {
  const shoe: Card[] = [];
  for (let d = 0; d < DECKS; d++) {
    for (const suit of SUITS) for (const rank of RANKS) shoe.push({ rank, suit });
  }
  for (let i = shoe.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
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

export function isPair(cards: Card[]): boolean {
  return cards.length === 2 && cardValue(cards[0]) === cardValue(cards[1]);
}

// Stratégie de base : 4 à 8 jeux, le croupier reste sur 17 souple, double après séparation autorisé.
export function basicStrategy(
  cards: Card[],
  dealerCard: Card,
  can: { double: boolean; split: boolean },
): Move {
  const dealer = cardValue(dealerCard);
  const { total, soft } = handTotal(cards);
  const between = (min: number, max: number) => dealer >= min && dealer <= max;
  const doubleOr = (fallback: Move): Move => (can.double ? "D" : fallback);

  if (can.split && isPair(cards)) {
    const value = cardValue(cards[0]);
    if (value === 11 || value === 8) return "Sp";
    if (value === 9 && (between(2, 6) || between(8, 9))) return "Sp";
    if (value === 7 && between(2, 7)) return "Sp";
    if (value === 6 && between(2, 6)) return "Sp";
    if (value === 4 && between(5, 6)) return "Sp";
    if ((value === 2 || value === 3) && between(2, 7)) return "Sp";
  }

  if (soft) {
    if (total >= 19) return "R";
    if (total === 18) {
      if (between(3, 6)) return doubleOr("R");
      return dealer <= 8 ? "R" : "T";
    }
    if (total === 17 && between(3, 6)) return doubleOr("T");
    if ((total === 15 || total === 16) && between(4, 6)) return doubleOr("T");
    if ((total === 13 || total === 14) && between(5, 6)) return doubleOr("T");
    return "T";
  }

  if (total >= 17) return "R";
  if (total >= 13) return between(2, 6) ? "R" : "T";
  if (total === 12) return between(4, 6) ? "R" : "T";
  if (total === 11) return dealer <= 10 ? doubleOr("T") : "T";
  if (total === 10) return dealer <= 9 ? doubleOr("T") : "T";
  if (total === 9) return between(3, 6) ? doubleOr("T") : "T";
  return "T";
}
