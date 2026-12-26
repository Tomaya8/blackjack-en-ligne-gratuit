export type RuleSet = "fr" | "s17" | "us";
/** T tirer, R rester, D doubler (sinon tirer), Dr doubler (sinon rester), Sp séparer, Ab abandonner (sinon tirer), Ar abandonner (sinon rester) */
export type Code = "T" | "R" | "D" | "Dr" | "Sp" | "Ab" | "Ar";

type Chart = { hard: Record<string, string>; soft: Record<string, string>; pairs: Record<string, string> };

export const RULE_LABELS: Record<RuleSet, { name: string; short: string }> = {
  fr: { name: "Règles françaises", short: "6 jeux, pas de carte cachée, le croupier reste sur 17" },
  s17: { name: "Règles classiques", short: "4 à 8 jeux, carte cachée, le croupier reste sur 17" },
  us: { name: "Règles américaines", short: "4 à 8 jeux, carte cachée, le croupier tire sur 17 souple" },
};

const S17: Chart = {
  hard: {
    "17 et +": "R R R R R R R R R R",
    "16": "R R R R R T T Ab Ab Ab",
    "15": "R R R R R T T T Ab T",
    "13-14": "R R R R R T T T T T",
    "12": "T T R R R T T T T T",
    "11": "D D D D D D D D D T",
    "10": "D D D D D D D D T T",
    "9": "T D D D D T T T T T",
    "5-8": "T T T T T T T T T T",
  },
  soft: {
    "A,9": "R R R R R R R R R R",
    "A,8": "R R R R R R R R R R",
    "A,7": "R Dr Dr Dr Dr R R T T T",
    "A,6": "T D D D D T T T T T",
    "A,4 et A,5": "T T D D D T T T T T",
    "A,2 et A,3": "T T T D D T T T T T",
  },
  pairs: {
    "A,A": "Sp Sp Sp Sp Sp Sp Sp Sp Sp Sp",
    "10,10": "R R R R R R R R R R",
    "9,9": "Sp Sp Sp Sp Sp R Sp Sp R R",
    "8,8": "Sp Sp Sp Sp Sp Sp Sp Sp Sp Sp",
    "7,7": "Sp Sp Sp Sp Sp Sp T T T T",
    "6,6": "Sp Sp Sp Sp Sp T T T T T",
    "5,5": "D D D D D D D D T T",
    "4,4": "T T T Sp Sp T T T T T",
    "2,2 et 3,3": "Sp Sp Sp Sp Sp Sp T T T T",
  },
};

export const CHARTS: Record<RuleSet, Chart> = {
  s17: S17,
  fr: {
    hard: {
      ...S17.hard,
      "16": "R R R R R T T T T T",
      "15": "R R R R R T T T T T",
      "11": "D D D D D D D D T T",
    },
    soft: S17.soft,
    pairs: {
      ...S17.pairs,
      "A,A": "Sp Sp Sp Sp Sp Sp Sp Sp Sp T",
      "8,8": "Sp Sp Sp Sp Sp Sp Sp Sp T T",
    },
  },
  us: {
    hard: {
      ...S17.hard,
      "17 et +": "R R R R R R R R R Ar",
      "15": "R R R R R T T T Ab Ab",
      "11": "D D D D D D D D D D",
    },
    soft: {
      ...S17.soft,
      "A,8": "R R R R Dr R R R R R",
      "A,7": "Dr Dr Dr Dr Dr R R T T T",
    },
    pairs: S17.pairs,
  },
};

function hardRow(total: number): string {
  if (total >= 17) return "17 et +";
  if (total === 13 || total === 14) return "13-14";
  if (total <= 8) return "5-8";
  return String(total);
}

type Situation = { total: number; soft: boolean; pair?: number };

/** Ligne du tableau pour une main de départ ou en cours. `pair` est la valeur d'une carte de la paire (As = 11). */
export function chartRow(rules: RuleSet, hand: Situation): { part: keyof Chart; row: string } {
  const chart = CHARTS[rules];
  if (hand.pair) {
    const name = hand.pair === 11 ? "A,A" : `${hand.pair},${hand.pair}`;
    return { part: "pairs", row: name in chart.pairs ? name : "2,2 et 3,3" };
  }
  if (hand.soft) {
    const name = `A,${hand.total - 11}`;
    return { part: "soft", row: name in chart.soft ? name : hand.total >= 15 ? "A,4 et A,5" : "A,2 et A,3" };
  }
  return { part: "hard", row: hardRow(hand.total) };
}

/** Case du tableau pour une main de départ ou en cours. */
export function chartCode(rules: RuleSet, hand: Situation, up: number): Code {
  if (!hand.pair && hand.soft && hand.total >= 21) return "R";
  // Le seul abandon contre un As à 17 et plus concerne le total 17.
  if (!hand.pair && !hand.soft && hand.total > 17) return "R";
  const { part, row } = chartRow(rules, hand);
  return CHARTS[rules][part][row].split(" ")[up - 2] as Code;
}
