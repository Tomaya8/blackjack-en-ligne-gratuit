import type { Card, GameRules, Round } from "./blackjack";
import type { SideResult } from "./sidebets";

export const START_CHIPS = 1000;
const HISTORY = 24;

export type Theme = "vert" | "bleu" | "bordeaux";
export type Stats = {
  chips: number;
  hands: number;
  good: number;
  moves: number;
  sound: boolean;
  coach: boolean;
  won: number;
  lost: number;
  blackjacks: number;
  streak: number;
  bestStreak: number;
  goodRun: number;
  peak: number;
  /** Gain net des derniers coups. */
  history: number[];
  trophies: string[];
  theme: Theme;
  fast: boolean;
  sides: boolean;
};
export type Daily = { date: string; chips: number; streak: number };
export type SavedGame = { round: Round; sides: SideResult[]; rules: GameRules; shoe: Card[] };

export const EMPTY: Stats = {
  chips: START_CHIPS,
  hands: 0,
  good: 0,
  moves: 0,
  sound: true,
  coach: true,
  won: 0,
  lost: 0,
  blackjacks: 0,
  streak: 0,
  bestStreak: 0,
  goodRun: 0,
  peak: START_CHIPS,
  history: [],
  trophies: [],
  theme: "vert",
  fast: false,
  sides: false,
};

export function load<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export function save(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Stockage indisponible : la partie continue sans sauvegarde.
  }
}

export function parisDate(offset = 0): string {
  return new Date(Date.now() - offset * 86400000).toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
}

/** Total rendu au joueur à la fin du coup, mises comprises. */
export function roundPayout(round: Round): number {
  return round.hands.reduce((sum, hand) => sum + (hand.payout ?? 0), 0) + round.insurancePayout;
}

/** Gain net du coup, paris annexes compris. */
export function roundNet(round: Round, sides: SideResult[]): number {
  const staked = round.hands.reduce((sum, hand) => sum + hand.bet, 0) + round.insurance;
  return roundPayout(round) - staked + sides.reduce((sum, side) => sum + side.payout - side.bet, 0);
}

type Trophy = { id: string; name: string; goal: string; done: (stats: Stats, round?: Round, daily?: Daily | null) => boolean };

const winners = (round?: Round) => round?.hands.filter((hand) => (hand.payout ?? 0) > hand.bet) ?? [];

export const TROPHIES: Trophy[] = [
  { id: "blackjack", name: "Vingt-et-un", goal: "Recevoir un blackjack", done: (s) => s.blackjacks > 0 },
  { id: "serie", name: "Série en cours", goal: "Gagner 5 coups de suite", done: (s) => s.bestStreak >= 5 },
  { id: "fautes", name: "Sans faute", goal: "Prendre 25 bonnes décisions de suite", done: (s) => s.goodRun >= 25 },
  { id: "split", name: "Quatre mains", goal: "Séparer jusqu'à 4 mains", done: (_, r) => !!r && [0, 1, 2].some((seat) => r.hands.filter((h) => h.seat === seat).length === 4) },
  { id: "table", name: "Table pleine", goal: "Gagner sur les 3 emplacements", done: (_, r) => new Set(winners(r).map((h) => h.seat)).size === 3 },
  { id: "cent", name: "Habitué", goal: "Jouer 100 mains", done: (s) => s.hands >= 100 },
  { id: "capital", name: "Capital doublé", goal: "Atteindre 2 000 jetons", done: (s) => s.peak >= 2 * START_CHIPS },
  { id: "defi", name: "Une semaine de défis", goal: "Terminer le défi 7 jours de suite", done: (_s, _r, d) => (d?.streak ?? 0) >= 7 },
];

/** Met à jour les statistiques après un coup terminé. */
export function recordRound(stats: Stats, round: Round, net: number, bank: number | null): Stats {
  const streak = net > 0 ? stats.streak + 1 : net < 0 ? 0 : stats.streak;
  return {
    ...stats,
    hands: stats.hands + new Set(round.hands.map((hand) => hand.seat)).size,
    won: stats.won + (net > 0 ? 1 : 0),
    lost: stats.lost + (net < 0 ? 1 : 0),
    blackjacks: stats.blackjacks + round.hands.filter((hand) => hand.result === "Blackjack !").length,
    streak,
    bestStreak: Math.max(stats.bestStreak, streak),
    peak: Math.max(stats.peak, bank ?? 0),
    history: [...stats.history, net].slice(-HISTORY),
  };
}

export function newTrophies(stats: Stats, round?: Round, daily?: Daily | null): Trophy[] {
  return TROPHIES.filter((trophy) => !stats.trophies.includes(trophy.id) && trophy.done(stats, round, daily));
}
