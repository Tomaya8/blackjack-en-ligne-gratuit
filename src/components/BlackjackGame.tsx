"use client";

import { useEffect, useRef, useState } from "react";
import PlayingCard from "@/components/PlayingCard";
import {
  MOVE_LABELS,
  act,
  advise,
  available,
  createShoe,
  decideInsurance,
  handTotal,
  isBlackjack,
  seededRandom,
  startRound,
  type Card,
  type GameRules,
  type Hand,
  type Move,
  type Round,
} from "@/lib/blackjack";
import { playCard, playChip, playWin } from "@/lib/sounds";
import { track } from "@/lib/track";

const START_CHIPS = 1000;
const RESHUFFLE_AT = 78;
const DAILY_HANDS = 10;
const DEAL_STEP = 160;
const CHIPS = [
  { value: 5, color: "#c0392b" },
  { value: 25, color: "#1f6f43" },
  { value: 100, color: "#1a1a2e" },
  { value: 500, color: "#6b3fa0" },
];
const ORDER: Move[] = ["T", "R", "D", "Sp", "Ab"];
const KEYS: Record<string, Move> = { t: "T", r: "R", d: "D", s: "Sp", a: "Ab" };

type Mode = "libre" | "defi";
type Stats = { chips: number; hands: number; good: number; moves: number; sound: boolean; coach: boolean };
type Daily = { date: string; chips: number; streak: number };

const EMPTY: Stats = { chips: START_CHIPS, hands: 0, good: 0, moves: 0, sound: true, coach: true };

function load<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Stockage indisponible : la partie continue sans sauvegarde.
  }
}

function parisDate(offset = 0): string {
  return new Date(Date.now() - offset * 86400000).toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
}

function totalLabel(hand: { cards: Card[]; fromSplit?: boolean }): string {
  if (!hand.fromSplit && isBlackjack(hand.cards)) return "Blackjack";
  const { total, soft } = handTotal(hand.cards);
  return soft && total < 21 ? `${total - 10}/${total}` : `${total}`;
}

export default function BlackjackGame({ defaultMode = "libre" }: { defaultMode?: Mode }) {
  const shoe = useRef<Card[]>([]);
  const [ready, setReady] = useState(false);
  const [stats, setStats] = useState<Stats>(EMPTY);
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [rules, setRules] = useState<GameRules>("fr");
  const [bet, setBet] = useState(25);
  const [round, setRound] = useState<Round | null>(null);
  const [feedback, setFeedback] = useState<{ good: boolean; text: string } | null>(null);
  const [daily, setDaily] = useState<Daily | null>(null);
  const [dailyRun, setDailyRun] = useState({ chips: START_CHIPS, played: 0 });
  const [copied, setCopied] = useState(false);
  const [full, setFull] = useState(false);

  useEffect(() => {
    setStats({ ...EMPTY, ...load<Partial<Stats>>("bj_stats") });
    setDaily(load<Daily>("bj_daily"));
    if (defaultMode === "defi") shoe.current = createShoe(seededRandom(parisDate()));
    setReady(true);
  }, [defaultMode]);

  useEffect(() => {
    if (!full) return;
    const onEscape = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEscape);
    };
  }, [full]);

  useEffect(() => {
    if (ready) save("bj_stats", stats);
  }, [ready, stats]);

  const isDaily = mode === "defi";
  const chips = isDaily ? dailyRun.chips : stats.chips;
  const phase = round?.phase ?? "bet";
  const between = phase === "bet" || phase === "over";
  const dailyOver = isDaily && phase !== "play" && phase !== "insurance" && (dailyRun.played >= DAILY_HANDS || chips < CHIPS[0].value);

  const stake = Math.min(bet, Math.floor(chips));

  const draw = () => {
    if (shoe.current.length === 0) shoe.current = createShoe();
    return shoe.current.pop()!;
  };

  const applyRound = (next: Round, bank: number, moves = { good: 0, total: 0 }) => {
    let chipsAfter = bank;
    if (next.phase === "over") {
      const won = next.hands.reduce((sum, hand) => sum + (hand.payout ?? 0), 0) + next.insurancePayout;
      chipsAfter += won;
      if (stats.sound && next.hands.some((hand) => (hand.payout ?? 0) > hand.bet)) playWin();
    }
    const finished = next.phase === "over" ? 1 : 0;
    setRound(next);
    setStats((s) => ({
      ...s,
      chips: isDaily ? s.chips : chipsAfter,
      hands: s.hands + finished,
      good: s.good + moves.good,
      moves: s.moves + moves.total,
    }));
    if (isDaily) {
      const played = dailyRun.played + finished;
      setDailyRun({ chips: chipsAfter, played });
      if (finished && (played >= DAILY_HANDS || chipsAfter < CHIPS[0].value)) completeDaily(chipsAfter);
    }
  };

  const completeDaily = (result: number) => {
    const today = parisDate();
    if (daily?.date === today) return;
    const streak = daily?.date === parisDate(1) ? daily.streak + 1 : 1;
    const entry = { date: today, chips: result, streak };
    setDaily(entry);
    save("bj_daily", entry);
    track("defi_termine", { jetons: result, serie: streak });
  };

  const changeMode = (next: Mode) => {
    if (!between || next === mode) return;
    setMode(next);
    setRound(null);
    setFeedback(null);
    setBet(25);
    if (next === "defi") {
      shoe.current = createShoe(seededRandom(parisDate()));
      setRules("fr");
      setDailyRun({ chips: START_CHIPS, played: 0 });
    } else {
      shoe.current = [];
    }
  };

  const deal = () => {
    if (!between || stake < CHIPS[0].value || dailyOver) return;
    if (!isDaily && shoe.current.length < RESHUFFLE_AT) shoe.current = createShoe();
    if (stats.sound) [0, 1, 2].forEach((i) => playCard((i * DEAL_STEP) / 1000));
    if (stats.hands === 0) track("premiere_partie");
    if (isDaily && dailyRun.played === 0) track("defi_commence");
    track("main_jouee", { mode, regles: rules });
    setFeedback(null);
    setBet(stake);
    applyRound(startRound(rules, stake, draw), chips - stake);
  };

  const play = (move: Move) => {
    if (!round || round.phase !== "play" || !available(round, chips)[move]) return;
    const best = advise(round, chips);
    const good = move === best;
    setFeedback({
      good,
      text: good ? `Bon choix : ${MOVE_LABELS[move].toLowerCase()}.` : `La stratégie conseillait : ${MOVE_LABELS[best].toLowerCase()}.`,
    });
    if (stats.sound && move !== "R" && move !== "Ab") playCard();
    const { round: next, cost } = act(round, move, draw);
    applyRound(next, chips - cost, { good: good ? 1 : 0, total: 1 });
  };

  const insure = (take: boolean) => {
    if (!round) return;
    const cost = take ? round.hands[0].bet / 2 : 0;
    setFeedback({
      good: !take,
      text: take ? "L'assurance est perdante en moyenne : la stratégie conseille de la refuser." : "Bon choix : l'assurance est perdante en moyenne.",
    });
    applyRound(decideInsurance(round, take, draw), chips - cost);
  };

  const addChip = (value: number) => {
    if (stats.sound) playChip();
    setBet((b) => Math.min(b + value, Math.floor(chips)));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest("input, textarea, select")) return;
      const move = KEYS[e.key.toLowerCase()];
      if (move && phase === "play") play(move);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const share = async () => {
    if (!daily) return;
    const text = `Défi blackjack du ${daily.date.split("-").reverse().join("/")} : ${daily.chips} jetons en ${DAILY_HANDS} mains (série : ${daily.streak} j). À vous : https://blackjack-en-ligne-gratuit.com/blackjack-gratuit`;
    track("defi_partage");
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }
    } catch {
      // Partage annulé.
    }
  };

  const toggleFull = () => {
    if (!full) track("plein_ecran");
    setFull(!full);
  };

  const can = round ? available(round, chips) : null;
  const holeHidden = !!round && round.phase !== "over" && round.dealer.length > 1;
  const accuracy = stats.moves > 0 ? Math.round((100 * stats.good) / stats.moves) : null;
  const toggle = "px-3 min-h-10 rounded-lg text-sm font-semibold transition-colors";
  const action = "min-h-12 px-4 rounded-lg font-bold transition-colors disabled:opacity-35 disabled:cursor-not-allowed";

  return (
    <section
      id="jouer"
      aria-label="Table de blackjack gratuite"
      className={full ? "fixed inset-0 z-[95] overflow-y-auto bg-white p-3 sm:p-6" : "scroll-mt-24 mb-10"}
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <div role="group" aria-label="Mode de jeu" className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {(["libre", "defi"] as Mode[]).map((m) => (
            <button key={m} onClick={() => changeMode(m)} disabled={!between} aria-pressed={mode === m} className={`${toggle} ${mode === m ? "bg-white shadow text-primary" : "text-text-light hover:text-text"}`}>
              {m === "libre" ? "Partie libre" : "Défi du jour"}
            </button>
          ))}
        </div>
        <button onClick={toggleFull} className={`${toggle} ml-auto border border-gray-200 hover:bg-gray-50`}>
          {full ? "Quitter" : "Plein écran"}
        </button>
      </div>

      <div className="bj-table rounded-[1.75rem] text-white px-4 py-5 sm:px-8 sm:py-7">
        <div className="flex justify-between text-sm mb-3">
          <p>
            Jetons <strong className="text-accent-light text-lg tabular-nums">{chips.toLocaleString("fr-FR")}</strong>
          </p>
          {isDaily ? (
            <p>Main {phase === "over" ? dailyRun.played : Math.min(dailyRun.played + 1, DAILY_HANDS)} sur {DAILY_HANDS}</p>
          ) : (
            accuracy !== null && <p>Précision <strong className="text-accent-light">{accuracy} %</strong></p>
          )}
        </div>

        <div className="min-h-[6.75rem] sm:min-h-[9.5rem] text-center">
          <p className="text-sm opacity-80 mb-2">
            Croupier{round && !holeHidden && ` : ${totalLabel({ cards: round.dealer })}`}
          </p>
          <div className="flex justify-center gap-2">
            {round?.dealer.map((card, i) => (
              <PlayingCard key={`${round.dealer.length > 2}-${i}`} card={card} hidden={holeHidden && i === 1} delay={i < 2 && !(i === 1 && rules === "fr") ? (i * 2 + 1) * DEAL_STEP : (i - 1) * DEAL_STEP * 2} overlap={i > 0 && round.dealer.length > 4} />
            ))}
          </div>
        </div>

        <p className="text-center text-[11px] sm:text-xs tracking-wide text-accent-light/80 my-2">
          Le blackjack est payé 3 pour 2. {rules === "fr" ? "Le croupier reste sur 17." : "Le croupier tire sur 17 souple."}
        </p>

        <div className="min-h-[8.5rem] sm:min-h-[12rem] flex flex-wrap justify-center items-start gap-x-6 gap-y-4">
          {round?.hands.map((hand: Hand, i) => (
            <div key={i} className={`text-center px-2 pb-2 rounded-xl ${round.hands.length > 1 && round.phase === "play" && i === round.active ? "outline-2 outline-accent" : ""}`}>
              <div className="flex justify-center">
                {hand.cards.map((card, j) => (
                  <PlayingCard key={`${hand.fromSplit}-${j}`} card={card} delay={j < 2 && !hand.fromSplit ? j * 2 * DEAL_STEP : 0} overlap={j > 0} />
                ))}
              </div>
              <p className="text-sm mt-2 tabular-nums">
                <strong>{totalLabel(hand)}</strong> · mise {hand.bet}
              </p>
              {hand.result && (
                <p className={`bj-result inline-block mt-1 px-3 py-0.5 rounded-full text-sm font-bold ${(hand.payout ?? 0) > hand.bet ? "bg-accent text-card-black" : "bg-black/35"}`}>
                  {hand.result}
                </p>
              )}
            </div>
          ))}
          {!round && !dailyOver && (
            <p className="self-center max-w-sm text-center opacity-90">
              {isDaily
                ? daily?.date === parisDate()
                  ? `Score retenu aujourd'hui : ${daily.chips} jetons. Vous pouvez rejouer pour vous entraîner, le score ne changera pas.`
                  : `Défi du jour : ${DAILY_HANDS} mains, ${START_CHIPS} jetons, le même sabot pour tout le monde. Finissez avec le plus de jetons possible.`
                : "Choisissez votre mise en jetons, puis distribuez."}
            </p>
          )}
        </div>

        <p aria-live="polite" className="min-h-6 text-center text-sm my-2">
          {phase === "insurance" && "Le croupier montre un As. Prendre l'assurance ?"}
          {phase !== "insurance" && stats.coach && feedback && (
            <span className={feedback.good ? "text-accent-light" : "text-white font-semibold"}>{feedback.text}</span>
          )}
        </p>

        {phase === "insurance" && round && (
          <div className="flex justify-center gap-3">
            <button onClick={() => insure(false)} className={`${action} bg-accent text-card-black hover:bg-accent-light`}>Refuser</button>
            <button onClick={() => insure(true)} disabled={chips < round.hands[0].bet / 2} className={`${action} border border-white/50 hover:bg-white/10`}>
              Assurer ({round.hands[0].bet / 2})
            </button>
          </div>
        )}

        {phase === "play" && can && (
          <div className="grid grid-cols-2 sm:flex sm:justify-center gap-2 sm:gap-3">
            {ORDER.filter((move) => move !== "Ab" || rules === "us").map((move) => (
              <button key={move} onClick={() => play(move)} disabled={!can[move]} className={`${action} ${move === "T" ? "bg-accent text-card-black hover:bg-accent-light" : move === "R" ? "bg-white text-card-black hover:bg-gray-200" : "border border-white/50 hover:bg-white/10"}`}>
                {MOVE_LABELS[move]}
              </button>
            ))}
          </div>
        )}

        {between && dailyOver && (
          <div className="text-center">
            <p className="text-lg font-bold mb-1">Défi terminé : {chips} jetons</p>
            {daily && <p className="text-sm opacity-90 mb-4">Score retenu aujourd&apos;hui : {daily.chips} jetons. Série : {daily.streak} jour{daily.streak > 1 ? "s" : ""}.</p>}
            <div className="flex flex-wrap justify-center gap-3">
              <button onClick={share} className={`${action} bg-accent text-card-black hover:bg-accent-light`}>{copied ? "Copié" : "Partager mon score"}</button>
              <button onClick={() => changeMode("libre")} className={`${action} border border-white/50 hover:bg-white/10`}>Partie libre</button>
            </div>
          </div>
        )}

        {between && !dailyOver && (chips < CHIPS[0].value ? (
          <div className="text-center">
            <button onClick={() => setStats((s) => ({ ...s, chips: START_CHIPS }))} className={`${action} bg-accent text-card-black hover:bg-accent-light`}>
              Reprendre {START_CHIPS} jetons
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <div role="group" aria-label="Ajouter à la mise" className="flex gap-3">
              {CHIPS.map(({ value, color }) => (
                <button key={value} onClick={() => addChip(value)} disabled={chips < value} aria-label={`Ajouter ${value}`} style={{ "--chip": color } as React.CSSProperties} className="bj-chip w-12 h-12 rounded-full text-sm font-bold disabled:opacity-35 hover:-translate-y-0.5 transition-transform">
                  {value}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <p className="text-sm">
                Mise <strong className="text-lg tabular-nums">{stake}</strong>
              </p>
              <button onClick={() => setBet(0)} className="text-sm underline underline-offset-4 min-h-11 px-1">Effacer</button>
              <button onClick={deal} disabled={!ready || stake < CHIPS[0].value} className={`${action} bg-accent text-card-black hover:bg-accent-light`}>
                {phase === "over" ? "Rejouer" : "Distribuer"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-3">
        {!isDaily && (
          <div role="group" aria-label="Règles de la table" className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {(["fr", "us"] as GameRules[]).map((r) => (
              <button key={r} onClick={() => { setRules(r); setRound(null); setFeedback(null); }} disabled={!between} aria-pressed={rules === r} className={`${toggle} ${rules === r ? "bg-white shadow text-primary" : "text-text-light hover:text-text"}`}>
                {r === "fr" ? "Règles françaises" : "Règles américaines"}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-1">
          <button onClick={() => setStats((s) => ({ ...s, coach: !s.coach }))} aria-pressed={stats.coach} className={`${toggle} border border-gray-200 hover:bg-gray-50`}>
            Conseils : {stats.coach ? "oui" : "non"}
          </button>
          <button onClick={() => setStats((s) => ({ ...s, sound: !s.sound }))} aria-pressed={stats.sound} className={`${toggle} border border-gray-200 hover:bg-gray-50`}>
            Son : {stats.sound ? "oui" : "non"}
          </button>
        </div>
      </div>

      <p className="text-xs text-text-light mt-3">
        Jetons fictifs sans valeur, aucun gain réel. Réservé aux plus de 18 ans. Raccourcis clavier : T tirer, R rester, D doubler, S séparer.
      </p>
    </section>
  );
}
