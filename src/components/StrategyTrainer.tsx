"use client";

import { useEffect, useRef, useState } from "react";
import PlayingCard from "@/components/PlayingCard";
import { MOVE_LABELS, cardValue, handTotal, type Card, type Move } from "@/lib/blackjack";
import { RULE_LABELS, chartCode, type RuleSet } from "@/lib/charts";
import { handEvs, type EvRules } from "@/lib/ev";
import { track } from "@/lib/track";

const SERIES = 20;
const SUITS: Card["suit"][] = ["♠", "♥", "♦", "♣"];
const EV_RULES: Record<RuleSet, EvRules> = {
  fr: { hitSoft17: false, peek: false, surrender: false },
  s17: { hitSoft17: false, peek: true, surrender: true },
  us: { hitSoft17: true, peek: true, surrender: true },
};
const KINDS = { tout: "Tout", dures: "Mains dures", souples: "Mains souples", paires: "Paires" };
type Kind = keyof typeof KINDS;
type Question = { cards: Card[]; up: Card };

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];
const card = (value: number): Card => ({
  rank: value === 11 ? "A" : value === 10 ? pick(["10", "V", "D", "R"]) : String(value),
  suit: pick(SUITS),
});
const between = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

function newQuestion(kind: Kind): Question {
  const type = kind === "tout" ? pick<Kind>(["dures", "dures", "souples", "paires"]) : kind;
  const up = card(between(2, 11));
  if (type === "paires") {
    const value = between(2, 11);
    return { cards: [card(value), card(value)], up };
  }
  if (type === "souples") return { cards: [card(11), card(between(2, 9))], up };
  // 9 à 17, sans paire ni As : les totaux où la décision change.
  for (;;) {
    const a = between(2, 10);
    const b = between(2, 10);
    if (a !== b && a + b >= 9 && a + b <= 17) return { cards: [card(a), card(b)], up };
  }
}

function describe({ cards }: Question) {
  const { total, soft } = handTotal(cards);
  const pair = cardValue(cards[0]) === cardValue(cards[1]) ? cardValue(cards[0]) : undefined;
  return { total, soft, pair };
}

export default function StrategyTrainer() {
  const [rules, setRules] = useState<RuleSet>("fr");
  const [kind, setKind] = useState<Kind>("tout");
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState<Move | null>(null);
  const [score, setScore] = useState({ good: 0, total: 0 });
  const started = useRef(false);

  useEffect(() => {
    setQuestion(newQuestion(kind));
    setAnswer(null);
    setScore({ good: 0, total: 0 });
  }, [kind, rules]);

  if (!question) return <div className="bj-table rounded-[1.75rem] min-h-[26rem] mb-10" />;

  const hand = describe(question);
  const up = cardValue(question.up);
  const code = chartCode(rules, hand, up);
  const best: Move = code === "Dr" ? "D" : code === "Ar" ? "Ab" : code;
  const moves: Move[] = ["T", "R", "D", ...(hand.pair ? (["Sp"] as Move[]) : []), ...(rules !== "fr" ? (["Ab"] as Move[]) : [])];
  const evs = handEvs(hand, up, EV_RULES[rules]);
  const done = score.total >= SERIES;

  const reply = (move: Move) => {
    if (answer) return;
    if (!started.current) {
      started.current = true;
      track("entrainement_commence", { regles: rules });
    }
    const good = move === best;
    setAnswer(move);
    setScore((s) => ({ good: s.good + (good ? 1 : 0), total: s.total + 1 }));
    if (score.total + 1 === SERIES) track("entrainement_termine", { score: score.good + (good ? 1 : 0) });
  };

  const next = () => {
    if (done) setScore({ good: 0, total: 0 });
    setQuestion(newQuestion(kind));
    setAnswer(null);
  };

  const chip = (active: boolean) =>
    `px-3 min-h-11 rounded-lg text-sm font-semibold border transition-colors ${active ? "bg-primary text-white border-primary" : "border-gray-300 hover:bg-gray-50"}`;

  return (
    <section id="entrainement" aria-label="Entraînement à la stratégie" className="mb-10 scroll-mt-24">
      <div className="flex flex-wrap gap-2 mb-2" role="group" aria-label="Type de mains">
        {(Object.keys(KINDS) as Kind[]).map((key) => (
          <button key={key} onClick={() => setKind(key)} aria-pressed={kind === key} className={chip(kind === key)}>{KINDS[key]}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Règles">
        {(Object.keys(RULE_LABELS) as RuleSet[]).map((key) => (
          <button key={key} onClick={() => setRules(key)} aria-pressed={rules === key} className={chip(rules === key)}>{RULE_LABELS[key].name}</button>
        ))}
      </div>

      <div className="bj-table rounded-[1.75rem] text-white px-4 py-6 sm:px-8">
        <p className="text-sm text-center mb-4">
          Question {Math.min(score.total + (answer ? 0 : 1), SERIES)} sur {SERIES} · {score.good} bonne{score.good > 1 ? "s" : ""} réponse{score.good > 1 ? "s" : ""}
        </p>
        <div className="grid grid-cols-2 gap-4 text-center mb-6">
          <div>
            <p className="text-sm opacity-80 mb-2">Croupier</p>
            <div className="flex justify-center"><PlayingCard key={`${question.up.rank}${question.up.suit}`} card={question.up} /></div>
          </div>
          <div>
            <p className="text-sm opacity-80 mb-2">Vous</p>
            <div className="flex justify-center">
              {question.cards.map((c, i) => (
                <PlayingCard key={`${c.rank}${c.suit}${i}`} card={c} overlap={i > 0} />
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {moves.map((move) => {
            const state = !answer
              ? "bg-white text-card-black hover:bg-accent-light"
              : move === best
                ? "bg-accent text-card-black"
                : move === answer
                  ? "bg-red-700 text-white"
                  : "bg-white/20 text-white";
            return (
              <button key={move} onClick={() => reply(move)} disabled={!!answer} className={`min-h-12 px-5 rounded-lg font-bold transition-colors ${state}`}>
                {MOVE_LABELS[move]}
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="min-h-28 mt-5 text-center">
          {answer && (
            <>
              <p className="font-bold text-lg">
                {answer === best ? "Exact." : `Il fallait ${MOVE_LABELS[best].toLowerCase()}.`}
              </p>
              <p className="text-sm opacity-90 mt-1">
                En moyenne, pour 100 jetons misés :{" "}
                {evs.map((e, i) => (
                  <span key={e.move} className="whitespace-nowrap">
                    {i > 0 && ", "}
                    {MOVE_LABELS[e.move].toLowerCase()} {e.ev >= 0 ? "+" : "−"}
                    {Math.abs(e.ev * 100).toFixed(0)}
                  </span>
                ))}
                .
              </p>
              {done && <p className="mt-2 font-semibold text-accent-light">Série terminée : {score.good} sur {SERIES}.</p>}
              <button onClick={next} className="mt-4 min-h-12 px-6 rounded-lg font-bold bg-accent text-card-black hover:bg-accent-light transition-colors">
                {done ? "Nouvelle série" : "Main suivante"}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
