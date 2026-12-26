"use client";

import { useState } from "react";
import { MOVE_LABELS } from "@/lib/blackjack";
import { RULE_LABELS, type RuleSet } from "@/lib/charts";
import { dealerOutcomes, handEvs, type EvRules } from "@/lib/ev";

const EV_RULES: Record<RuleSet, EvRules> = {
  fr: { hitSoft17: false, peek: false, surrender: false },
  s17: { hitSoft17: false, peek: true, surrender: true },
  us: { hitSoft17: true, peek: true, surrender: true },
};
const UPS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const HANDS: { id: string; label: string; total: number; soft: boolean; pair?: number }[] = [
  ...[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((total) => ({ id: `d${total}`, label: `Total ${total}`, total, soft: false })),
  ...[2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ id: `s${n}`, label: `As et ${n}`, total: 11 + n, soft: true })),
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({ id: `p${n}`, label: `Paire de ${n}`, total: 2 * n, soft: false, pair: n })),
  { id: "p11", label: "Paire d'As", total: 12, soft: true, pair: 11 },
];
const pct = (value: number) => `${(100 * value).toLocaleString("fr-FR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })} %`;

function bust(total: number, soft: boolean): number {
  if (soft || total <= 11) return 0;
  return Math.min(total - 8, 13) / 13;
}

export default function ProbabilityCalculator() {
  const [handId, setHandId] = useState("d16");
  const [up, setUp] = useState(10);
  const [rules, setRules] = useState<RuleSet>("fr");
  const hand = HANDS.find((h) => h.id === handId)!;
  const evs = handEvs(hand, up, EV_RULES[rules]);
  const dealer = dealerOutcomes(up, EV_RULES[rules]);
  const select = "w-full min-h-11 border border-gray-300 rounded-lg px-3 bg-white";

  return (
    <section id="calculateur" aria-label="Calculateur de blackjack" className="mb-10 border border-gray-200 rounded-2xl bg-white p-5 sm:p-7 scroll-mt-24">
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <label className="text-sm font-semibold" htmlFor="calc-main">
          Votre main
          <select id="calc-main" value={handId} onChange={(e) => setHandId(e.target.value)} className={select}>
            {HANDS.map((h) => <option key={h.id} value={h.id}>{h.label}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold" htmlFor="calc-croupier">
          Carte du croupier
          <select id="calc-croupier" value={up} onChange={(e) => setUp(Number(e.target.value))} className={select}>
            {UPS.map((value) => <option key={value} value={value}>{value === 11 ? "As" : value === 10 ? "10 ou figure" : value}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold" htmlFor="calc-regles">
          Règles
          <select id="calc-regles" value={rules} onChange={(e) => setRules(e.target.value as RuleSet)} className={select}>
            {(Object.keys(RULE_LABELS) as RuleSet[]).map((key) => <option key={key} value={key}>{RULE_LABELS[key].name}</option>)}
          </select>
        </label>
      </div>

      <div aria-live="polite">
        <p className="text-lg mb-4">
          Meilleure décision : <strong className="text-primary">{MOVE_LABELS[evs[0].move].toLowerCase()}</strong>
        </p>
        <table className="w-full text-sm mb-6">
          <caption className="text-left text-text-light mb-2">Résultat moyen pour 100 jetons misés</caption>
          <tbody>
            {evs.map((e) => (
              <tr key={e.move} className="border-t border-gray-200">
                <th scope="row" className="text-left py-2.5 font-medium">{MOVE_LABELS[e.move]}</th>
                <td className={`text-right tabular-nums font-bold ${e.ev >= 0 ? "text-primary" : "text-card-red"}`}>
                  {e.ev >= 0 ? "+" : "−"}{Math.abs(e.ev * 100).toLocaleString("fr-FR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 rounded-lg p-4">
            <dt className="text-text-light">Vous sautez en tirant une carte</dt>
            <dd className="text-2xl font-bold tabular-nums">{pct(bust(hand.total, hand.soft))}</dd>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <dt className="text-text-light">Le croupier saute</dt>
            <dd className="text-2xl font-bold tabular-nums">{pct(dealer.bust)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
