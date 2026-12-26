// Valeurs espérées calculées avec un nombre infini de jeux : chaque carte garde la même probabilité.
// Les écarts avec un sabot de 6 jeux sont de l'ordre de quelques millièmes de mise.

export type EvRules = {
  /** Le croupier tire sur 17 souple. */
  hitSoft17: boolean;
  /** Le croupier a une carte cachée et vérifie son blackjack avant le tour des joueurs. */
  peek: boolean;
  surrender: boolean;
};

export type EvMove = "T" | "R" | "D" | "Sp" | "Ab";

const CARDS: [number, number][] = [
  [2, 1 / 13], [3, 1 / 13], [4, 1 / 13], [5, 1 / 13], [6, 1 / 13],
  [7, 1 / 13], [8, 1 / 13], [9, 1 / 13], [10, 4 / 13], [11, 1 / 13],
];

function add(total: number, soft: boolean, card: number): [number, boolean] {
  let next = total + card;
  let aces = (soft ? 1 : 0) + (card === 11 ? 1 : 0);
  while (next > 21 && aces > 0) {
    next -= 10;
    aces--;
  }
  return [next, aces > 0];
}

/** Probabilités finales du croupier : clés 17 à 21, "bust" et "bj". */
export function dealerOutcomes(up: number, rules: EvRules): Record<string, number> {
  const out: Record<string, number> = { 17: 0, 18: 0, 19: 0, 20: 0, 21: 0, bust: 0, bj: 0 };
  const play = (total: number, soft: boolean, p: number) => {
    if (total > 21) out.bust += p;
    else if (total > 17 || (total === 17 && !(soft && rules.hitSoft17))) out[total] += p;
    else for (const [card, q] of CARDS) play(...add(total, soft, card), p * q);
  };
  for (const [card, q] of CARDS) {
    if (up + card === 21) out.bj += q;
    else play(...add(up, up === 11, card), q);
  }
  if (rules.peek && out.bj > 0) {
    const rest = 1 - out.bj;
    for (const key of Object.keys(out)) out[key] = key === "bj" ? 0 : out[key] / rest;
  }
  return out;
}

export function evaluator(up: number, rules: EvRules) {
  const dealer = dealerOutcomes(up, rules);
  const memo = new Map<string, number>();

  const stand = (total: number): number => {
    if (total > 21) return -1;
    let ev = dealer.bust - dealer.bj;
    for (let d = 17; d <= 21; d++) ev += dealer[d] * Math.sign(total - d);
    return ev;
  };
  const best = (total: number, soft: boolean): number => {
    if (total > 21) return -1;
    if (total === 21) return stand(21);
    const key = `${total}${soft}`;
    const known = memo.get(key);
    if (known !== undefined) return known;
    const value = Math.max(stand(total), hit(total, soft));
    memo.set(key, value);
    return value;
  };
  const hit = (total: number, soft: boolean): number =>
    CARDS.reduce((sum, [card, q]) => sum + q * best(...add(total, soft, card)), 0);
  const double = (total: number, soft: boolean): number =>
    2 * CARDS.reduce((sum, [card, q]) => sum + q * stand(add(total, soft, card)[0]), 0);
  // Une séparation, double autorisé ensuite, une seule carte par As.
  const split = (card: number): number =>
    2 *
    CARDS.reduce((sum, [next, q]) => {
      const [total, soft] = add(card, card === 11, next);
      const value = card === 11 ? stand(total) : Math.max(best(total, soft), double(total, soft));
      return sum + q * value;
    }, 0);

  return { dealer, stand, hit, double, split };
}

export function handEvs(
  hand: { total: number; soft: boolean; pair?: number },
  up: number,
  rules: EvRules,
): { move: EvMove; ev: number }[] {
  const e = evaluator(up, rules);
  const list: { move: EvMove; ev: number }[] = [
    { move: "T", ev: e.hit(hand.total, hand.soft) },
    { move: "R", ev: e.stand(hand.total) },
    { move: "D", ev: e.double(hand.total, hand.soft) },
  ];
  if (hand.pair) list.push({ move: "Sp", ev: e.split(hand.pair) });
  if (rules.surrender) list.push({ move: "Ab", ev: -0.5 });
  return list.sort((a, b) => b.ev - a.ev);
}
