"use client";

import { useState } from "react";
import StrategyChart from "@/components/StrategyChart";
import type { GameRules } from "@/lib/blackjack";
import { RULE_LABELS } from "@/lib/charts";
import { EMPTY, TROPHIES, type Stats, type Theme } from "@/lib/gameStats";
import { SIDE_NAMES, SIDE_PAYS, type SideKind } from "@/lib/sidebets";

const number = (value: number) => value.toLocaleString("fr-FR");
const percent = (part: number, whole: number) => (whole > 0 ? `${Math.round((100 * part) / whole)} %` : "–");

export function ChartPanel({ rules, current }: { rules: GameRules; current?: React.ComponentProps<typeof StrategyChart>["current"] }) {
  return (
    <>
      <p className="text-sm text-text-light mb-4">
        {RULE_LABELS[rules].name} : {RULE_LABELS[rules].short}.{current && " La case de votre main est entourée."}
      </p>
      <StrategyChart rules={rules} current={current} />
    </>
  );
}

export function StatsPanel({ stats, canReset, onReset }: { stats: Stats; canReset: boolean; onReset: () => void }) {
  const [asking, setAsking] = useState(false);
  const rounds = stats.history.length;
  const top = Math.max(1, ...stats.history.map(Math.abs));
  const figures = [
    ["Mains jouées", number(stats.hands)],
    ["Coups gagnés", percent(stats.won, stats.won + stats.lost)],
    ["Bonnes décisions", percent(stats.good, stats.moves)],
    ["Blackjacks", number(stats.blackjacks)],
    ["Meilleure série", number(stats.bestStreak)],
    ["Record de jetons", number(stats.peak)],
  ];
  return (
    <>
      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-5 mb-7">
        {figures.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-sm text-text-light">{label}</dt>
            <dd className="text-2xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <h3 className="font-bold mb-2">Derniers coups</h3>
      {rounds === 0 ? (
        <p className="text-sm text-text-light mb-7">Vos résultats apparaîtront ici après la première main.</p>
      ) : (
        <div
          role="img"
          aria-label={`${stats.history.filter((net) => net > 0).length} coups gagnés et ${stats.history.filter((net) => net < 0).length} perdus sur les ${rounds} derniers`}
          className="flex items-center gap-1 h-24 mb-7"
        >
          {stats.history.map((net, i) => (
            <span key={i} className="flex-1 max-w-6 h-full flex flex-col justify-center">
              <span className="flex-1 flex items-end">{net > 0 && <span className="w-full rounded-t bg-primary-light" style={{ height: `${Math.max(8, (100 * net) / top)}%` }} />}</span>
              <span className="h-px bg-gray-400" />
              <span className="flex-1 flex items-start">{net < 0 && <span className="w-full rounded-b bg-card-red" style={{ height: `${Math.max(8, (-100 * net) / top)}%` }} />}</span>
            </span>
          ))}
        </div>
      )}
      <h3 className="font-bold mb-2">Trophées : {stats.trophies.length} sur {TROPHIES.length}</h3>
      <ul className="grid sm:grid-cols-2 gap-x-6 mb-6">
        {TROPHIES.map((trophy) => {
          const done = stats.trophies.includes(trophy.id);
          return (
            <li key={trophy.id} className="flex items-center gap-3 py-2.5 border-b border-gray-200">
              <span aria-hidden="true" className={`w-8 h-8 shrink-0 rounded-full grid place-items-center font-bold ${done ? "bg-accent text-card-black" : "border-2 border-gray-300"}`}>
                {done && "✓"}
              </span>
              <span>
                <span className="block font-semibold">{trophy.name}{done && <span className="sr-only"> (obtenu)</span>}</span>
                <span className="block text-sm text-text-light">{trophy.goal}</span>
              </span>
            </li>
          );
        })}
      </ul>
      {asking ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm">Effacer les statistiques, les trophées et le solde ?</p>
          <button onClick={() => { onReset(); setAsking(false); }} className="min-h-11 px-4 rounded-lg font-semibold bg-card-red text-white">Tout effacer</button>
          <button onClick={() => setAsking(false)} className="min-h-11 px-4 rounded-lg font-semibold border border-gray-300">Annuler</button>
        </div>
      ) : (
        <button onClick={() => setAsking(true)} disabled={!canReset} className="min-h-11 text-sm underline underline-offset-4 disabled:opacity-50">
          Remettre à zéro
        </button>
      )}
    </>
  );
}

const THEMES: { id: Theme; name: string; color: string }[] = [
  { id: "vert", name: "Vert", color: "#14713d" },
  { id: "bleu", name: "Bleu nuit", color: "#1d4a7a" },
  { id: "bordeaux", name: "Bordeaux", color: "#7a2436" },
];

function Switch({ label, note, on, onChange }: { label: string; note?: string; on: boolean; onChange: () => void }) {
  return (
    <button role="switch" aria-checked={on} onClick={onChange} className="w-full min-h-14 py-2 flex items-center justify-between gap-4 text-left border-b border-gray-200">
      <span>
        <span className="block font-semibold">{label}</span>
        {note && <span className="block text-sm text-text-light">{note}</span>}
      </span>
      <span aria-hidden="true" className={`shrink-0 w-12 h-7 rounded-full p-1 flex transition-colors ${on ? "bg-primary justify-end" : "bg-gray-400"}`}>
        <span className="w-5 h-5 rounded-full bg-white" />
      </span>
    </button>
  );
}

export function SettingsPanel({ stats, update }: { stats: Stats; update: (change: Partial<Stats>) => void }) {
  return (
    <>
      <fieldset className="mb-4">
        <legend className="font-semibold mb-2">Couleur du tapis</legend>
        <div className="flex flex-wrap gap-2">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              onClick={() => update({ theme: theme.id })}
              aria-pressed={stats.theme === theme.id}
              className={`min-h-11 pl-2 pr-4 rounded-full flex items-center gap-2 text-sm font-semibold border-2 ${stats.theme === theme.id ? "border-card-black" : "border-gray-200"}`}
            >
              <span aria-hidden="true" className="w-7 h-7 rounded-full" style={{ background: theme.color }} />
              {theme.name}
            </button>
          ))}
        </div>
      </fieldset>
      <Switch label="Conseils" note="Dit après chaque décision si elle suit la stratégie de base" on={stats.coach} onChange={() => update({ coach: !stats.coach })} />
      <Switch label="Son" on={stats.sound} onChange={() => update({ sound: !stats.sound })} />
      <Switch label="Distribution rapide" on={stats.fast} onChange={() => update({ fast: !stats.fast })} />
      <Switch label="Paris annexes" note="Paire et 21+3, en partie libre" on={stats.sides} onChange={() => update({ sides: !stats.sides })} />
      {stats.sides && (
        <div className="grid sm:grid-cols-2 gap-6 mt-4">
          {(Object.keys(SIDE_PAYS) as SideKind[]).map((kind) => (
            <div key={kind}>
              <h3 className="font-bold">{SIDE_NAMES[kind]}</h3>
              <ul className="text-sm mb-1">
                {SIDE_PAYS[kind].pays.map(([name, pay]) => (
                  <li key={name} className="flex justify-between gap-4 py-1"><span>{name}</span><strong className="whitespace-nowrap">{pay} pour 1</strong></li>
                ))}
              </ul>
              <p className="text-sm text-text-light">Coût moyen : {SIDE_PAYS[kind].cost} de la mise.</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export const resetStats = (stats: Stats): Stats => ({ ...EMPTY, sound: stats.sound, coach: stats.coach, theme: stats.theme, fast: stats.fast, sides: stats.sides });
