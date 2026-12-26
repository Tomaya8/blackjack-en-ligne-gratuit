import type { Card } from "./blackjack";

export type SideKind = "paire" | "trio";
export type SideResult = { seat: number; kind: SideKind; bet: number; /** Montant rendu, mise comprise. */ payout: number; label: string };

export const SIDE_NAMES: Record<SideKind, string> = { paire: "Paire", trio: "21+3" };

/** Barèmes de la page /blackjack-side-bets, avec le coût moyen pour six jeux. */
export const SIDE_PAYS: Record<SideKind, { cost: string; pays: [string, number][] }> = {
  paire: { cost: "6,1 %", pays: [["Paire parfaite (même symbole)", 25], ["Paire colorée", 12], ["Paire mixte", 6]] },
  trio: { cost: "13,4 %", pays: [["Quinte flush", 30], ["Brelan", 20], ["Suite", 10], ["Couleur", 5]] },
};

const ORDER = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "V", "D", "R"];
const isRed = (card: Card) => card.suit === "♥" || card.suit === "♦";

function pairPay([a, b]: Card[]): [string, number] | null {
  if (a.rank !== b.rank) return null;
  const { pays } = SIDE_PAYS.paire;
  if (a.suit === b.suit) return ["Paire parfaite", pays[0][1]];
  return isRed(a) === isRed(b) ? pays[1] : pays[2];
}

function trioPay(cards: Card[]): [string, number] | null {
  const { pays } = SIDE_PAYS.trio;
  const flush = cards.every((card) => card.suit === cards[0].suit);
  const [x, y, z] = cards.map((card) => ORDER.indexOf(card.rank)).sort((a, b) => a - b);
  // L'As se place aussi après le Roi : D-R-A.
  const straight = (y === x + 1 && z === y + 1) || (x === 0 && y === 11 && z === 12);
  if (straight && flush) return pays[0];
  if (x === z) return pays[1];
  if (straight) return pays[2];
  return flush ? pays[3] : null;
}

/** `cards` : les deux premières cartes du joueur ; `up` : la carte visible du croupier. */
export function settleSide(kind: SideKind, seat: number, bet: number, cards: Card[], up: Card): SideResult {
  const win = kind === "paire" ? pairPay(cards) : trioPay([...cards, up]);
  return { seat, kind, bet, payout: win ? bet * (win[1] + 1) : 0, label: win ? win[0] : "" };
}
