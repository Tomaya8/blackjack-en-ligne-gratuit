"use client";

import { useEffect, useState } from "react";
import "@/components/jeu/jeu.css";
import TableCard from "@/components/jeu/TableCard";
import { playCard, playChip, playWin } from "@/lib/sounds";
import { load, save } from "@/lib/gameStats";
import { track } from "@/lib/track";
import { MAX_BET, PAYS, START_CREDITS, bestHold, evaluate, payFor, shuffled, toCard } from "@/lib/videopoker";

type Stats = { credits: number; bet: number; hands: number; /** Mains jouées sans demander le conseil. */ judged: number; good: number; best: number; sound: boolean };
const EMPTY: Stats = { credits: START_CREDITS, bet: 1, hands: 0, judged: 0, good: 0, best: 0, sound: true };
const DEAL_STEP = 90;

const decimal = (value: number) => value.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const label = (c: number) => {
  const { rank, suit } = toCard(c);
  return `${rank === "A" ? "As" : rank}${suit}`;
};

export default function VideoPoker() {
  const [stats, setStats] = useState<Stats>(EMPTY);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<"bet" | "hold" | "over">("bet");
  const [hand, setHand] = useState<number[]>([]);
  const [rest, setRest] = useState<number[]>([]);
  const [held, setHeld] = useState(0);
  const [bet, setBet] = useState(1);
  const [best, setBest] = useState<{ hold: number; value: number } | null>(null);
  const [hint, setHint] = useState(false);
  const [result, setResult] = useState<{ category: number; win: number; good: boolean | null; advice: string } | null>(null);
  const [drawn, setDrawn] = useState(0);

  useEffect(() => {
    const saved = { ...EMPTY, ...load<Partial<Stats>>("vp_stats") };
    setStats(saved);
    setBet(Math.min(saved.bet, MAX_BET, Math.max(1, saved.credits)));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) save("vp_stats", stats);
  }, [ready, stats]);

  // Le calcul du meilleur choix attend que les cartes soient affichées.
  useEffect(() => {
    if (phase !== "hold") return;
    const timer = window.setTimeout(() => setBest(bestHold(hand, bet)), 50);
    return () => clearTimeout(timer);
  }, [phase, hand, bet]);

  const stake = Math.min(bet, stats.credits);
  const broke = phase !== "hold" && stats.credits < 1;

  const deal = () => {
    if (!ready || broke) return;
    const deck = shuffled();
    if (stats.sound) for (let i = 0; i < 5; i++) playCard((i * DEAL_STEP) / 1000);
    if (stats.hands === 0) track("video_poker_debut");
    track("video_poker_main", { mise: stake });
    setBet(stake);
    setHand(deck.slice(0, 5));
    setRest(deck.slice(5, 10));
    setHeld(0);
    setBest(null);
    setHint(false);
    setResult(null);
    setDrawn(0);
    setStats((s) => ({ ...s, credits: s.credits - stake, bet: stake }));
    setPhase("hold");
  };

  const toggle = (i: number) => {
    if (phase !== "hold") return;
    if (stats.sound) playChip();
    setHeld(held ^ (1 << i));
  };

  const draw = () => {
    if (phase !== "hold") return;
    const optimal = best ?? bestHold(hand, bet);
    const next = hand.map((card, i) => (held & (1 << i) ? card : rest[i]));
    const category = evaluate(next[0], next[1], next[2], next[3], next[4]);
    const win = payFor(category, bet);
    const kept = hand.filter((_, i) => optimal.hold & (1 << i)).map(label).join(" ");
    const good = held === optimal.hold;
    if (stats.sound) (win > 0 ? playWin : playCard)();
    setHand(next);
    setDrawn(31 & ~held);
    setResult({
      category,
      win,
      good: hint ? null : good,
      advice: `${optimal.hold === 0 ? "tout changer" : optimal.hold === 31 ? "tout garder" : `garder ${kept}`} (${decimal(optimal.value)} crédit en moyenne par crédit misé)`,
    });
    setStats((s) => ({ ...s, credits: s.credits + win, hands: s.hands + 1, judged: s.judged + (hint ? 0 : 1), good: s.good + (good && !hint ? 1 : 0), best: Math.max(s.best, win) }));
    setPhase("over");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest("input, textarea, select")) return;
      if (phase === "hold" && "12345".includes(e.key)) toggle(Number(e.key) - 1);
      if (e.key === "Enter" && e.target === document.body) (phase === "hold" ? draw : deal)();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const current = hand.length === 5 ? evaluate(hand[0], hand[1], hand[2], hand[3], hand[4]) : 0;
  const button = "min-h-12 px-5 rounded-lg font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
  const message = !ready
    ? ""
    : broke
      ? "Vous n'avez plus de crédits. Reprenez-en gratuitement."
      : phase === "bet"
        ? "Choisissez votre mise, puis distribuez."
        : phase === "hold"
          ? hint && best
            ? best.hold === 0
              ? "Meilleur choix : tout changer."
              : `Meilleur choix : garder ${hand.filter((_, i) => best.hold & (1 << i)).map(label).join(" ")}.`
            : "Touchez les cartes à garder, puis tirez."
          : result!.win > 0
            ? `${PAYS[result!.category].name} : vous gagnez ${result!.win} crédit${result!.win > 1 ? "s" : ""}.`
            : "Pas de combinaison gagnante.";

  return (
    <section id="jouer" aria-label="Vidéo poker gratuit" className="jeu scroll-mt-24 mb-10 text-white">
      <table className="w-full text-xs sm:text-sm tabular-nums">
        <caption className="sr-only">Gains selon la mise, en crédits</caption>
        <tbody>
          {PAYS.map((row, i) => i).reverse().filter((i) => i > 0).map((i) => (
            <tr key={i} className={phase !== "bet" && current === i ? "bg-accent text-card-black font-bold" : "odd:bg-white/5"}>
              <th scope="row" className="text-left font-semibold px-3 sm:px-5 py-0.5 sm:py-1">{PAYS[i].name}</th>
              {[1, 2, 3, 4, 5].map((n) => (
                <td key={n} className={`text-right px-2 sm:px-4 ${n === stake || (phase !== "bet" && n === bet) ? "font-bold" : "opacity-60 max-sm:hidden"}`}>
                  {payFor(i, n).toLocaleString("fr-FR")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="jeu-felt !py-4" style={{ "--cw": "clamp(3.25rem, 18cqw, 6.5rem)" } as React.CSSProperties}>
        <div className="flex justify-between text-sm px-2 mb-3">
          <p>Crédits <strong className="text-accent-light text-lg tabular-nums">{stats.credits.toLocaleString("fr-FR")}</strong></p>
          {stats.judged > 0 && <p>Choix justes <strong className="text-accent-light">{Math.round((100 * stats.good) / stats.judged)} %</strong></p>}
        </div>
        <div className="flex justify-center gap-1 sm:gap-3" style={{ "--cw": "clamp(3.25rem, 17.5cqw, 6.5rem)" } as React.CSSProperties}>
          {[0, 1, 2, 3, 4].map((i) => {
            const keep = !!(held & (1 << i));
            return hand.length === 0 ? (
              <div key={i} className="rounded-lg border-2 border-dashed border-white/25" style={{ width: "var(--cw)", aspectRatio: "1 / 1.42" }} />
            ) : (
              <button
                key={i}
                onClick={() => toggle(i)}
                disabled={phase !== "hold"}
                aria-pressed={keep}
                aria-label={`${label(hand[i])}${keep ? ", gardée" : ""}`}
                className={`rounded-lg transition-transform ${keep ? "-translate-y-1" : ""}`}
              >
                <TableCard key={`${hand[i]}`} card={toCard(hand[i])} delay={phase === "hold" ? i * DEAL_STEP : drawn & (1 << i) ? i * 60 : 0} />
                <span className={`block mt-1.5 text-[11px] sm:text-xs font-bold rounded ${keep ? "bg-accent text-card-black" : "invisible"}`}>Gardée</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-3 py-4 text-center">
        <div aria-live="polite" className="min-h-14">
          <p className="font-semibold">{message}</p>
          {phase === "over" && result && (
            <p className="text-sm opacity-90">
              {result.good === true ? "Bon choix. " : result.good === false ? "Meilleur choix : " : ""}
              {result.good === true ? "" : result.good === false ? `${result.advice}.` : ""}
            </p>
          )}
        </div>
        {broke ? (
          <button onClick={() => { setStats((s) => ({ ...s, credits: START_CREDITS })); setBet(1); setPhase("bet"); setHand([]); }} className={`${button} bg-accent text-card-black`}>
            Reprendre {START_CREDITS} crédits
          </button>
        ) : phase === "hold" ? (
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setHint(true)} disabled={hint || !best} className={`${button} border border-white/45 hover:bg-white/10`}>Voir le meilleur choix</button>
            <button onClick={draw} className={`${button} bg-accent text-card-black hover:bg-accent-light`}>Tirer</button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div role="group" aria-label="Mise en crédits" className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} onClick={() => setBet(n)} disabled={stats.credits < n} aria-pressed={stake === n} className={`w-11 h-12 rounded-lg font-bold disabled:opacity-40 ${stake === n ? "bg-white text-card-black" : "border border-white/35 hover:bg-white/10"}`}>
                  {n}
                </button>
              ))}
            </div>
            <button onClick={deal} disabled={!ready} className={`${button} bg-accent text-card-black hover:bg-accent-light`}>{phase === "over" ? "Rejouer" : "Distribuer"}</button>
          </div>
        )}
        <p className="text-xs opacity-75 mt-4">
          Crédits fictifs sans valeur, aucun gain réel. Réservé aux plus de 18 ans.{" "}
          <button onClick={() => setStats((s) => ({ ...s, sound: !s.sound }))} aria-pressed={stats.sound} className="underline underline-offset-2">Son : {stats.sound ? "oui" : "non"}</button>
          <span className="max-sm:hidden"> Clavier : 1 à 5 garder, Entrée tirer.</span>
        </p>
      </div>
    </section>
  );
}
