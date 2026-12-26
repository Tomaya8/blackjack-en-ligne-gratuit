"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import "@/components/jeu/jeu.css";
import { CHIPS, Chip, ChipStack } from "@/components/jeu/Chips";
import Sheet from "@/components/jeu/Sheet";
import TableCard from "@/components/jeu/TableCard";
import { ChartPanel, SettingsPanel, StatsPanel, resetStats } from "@/components/jeu/panels";
import {
  MOVE_LABELS,
  act,
  advise,
  available,
  cardValue,
  createShoe,
  decideInsurance,
  handTotal,
  insuranceCost,
  isBlackjack,
  seededRandom,
  startRound,
  type Card,
  type GameRules,
  type Hand,
  type Move,
  type Round,
} from "@/lib/blackjack";
import { chartRow } from "@/lib/charts";
import {
  EMPTY,
  START_CHIPS,
  load,
  newTrophies,
  parisDate,
  recordRound,
  roundNet,
  roundPayout,
  save,
  type Daily,
  type SavedGame,
  type Stats,
} from "@/lib/gameStats";
import { SIDE_NAMES, settleSide, type SideKind, type SideResult } from "@/lib/sidebets";
import { playBlackjackWin, playCard, playChip, playFlip, playLose, playPush, playWin } from "@/lib/sounds";
import { track } from "@/lib/track";

const RESHUFFLE_AT = 78;
const DAILY_HANDS = 10;
const MIN_BET = CHIPS[0].value;
const ORDER: Move[] = ["T", "R", "D", "Sp", "Ab"];
const KEYS: Record<string, Move> = { t: "T", r: "R", d: "D", s: "Sp", a: "Ab" };
const SIDES: SideKind[] = ["paire", "trio"];
const SEATS = [0, 1, 2];
const CENTER = 1;

type Mode = "libre" | "defi";
type Spot = { seat: number; kind: "main" | SideKind };
type Bets = Record<Spot["kind"], number[]>;
type Panel = "tableau" | "stats" | "reglages";
/** Ce que la table montre déjà : le coup est calculé d'avance, puis dévoilé carte par carte. */
type View = { dealt: boolean; dealer: number; hole: boolean; settled: boolean };

const FIRST_BETS: Bets = { main: [0, 25, 0], paire: [0, 0, 0], trio: [0, 0, 0] };
const NO_BETS: Bets = { main: [0, 0, 0], paire: [0, 0, 0], trio: [0, 0, 0] };
const IDLE: View = { dealt: true, dealer: 0, hole: true, settled: true };

const number = (value: number) => value.toLocaleString("fr-FR");
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
const total = (bets: Bets) => sum(bets.main) + sum(bets.paire) + sum(bets.trio);

/** Réduit la mise à ce que le joueur peut payer : paris annexes d'abord, puis les emplacements en trop. */
function fit(bets: Bets, chips: number, sides: boolean): Bets {
  if (!sides) bets = { ...NO_BETS, main: bets.main };
  if (total(bets) <= chips) return bets;
  if (sum(bets.main) <= chips) return { ...NO_BETS, main: bets.main };
  const seat = Math.max(0, bets.main.findIndex((bet) => bet > 0));
  const single = Math.min(bets.main[seat], Math.floor(chips));
  return { ...NO_BETS, main: SEATS.map((s) => (s === seat ? single : 0)) };
}

function totalLabel(hand: { cards: Card[]; fromSplit?: boolean }): string {
  if (!hand.fromSplit && isBlackjack(hand.cards)) return "Blackjack";
  const { total: points, soft } = handTotal(hand.cards);
  return soft && points < 21 ? `${points - 10}/${points}` : `${points}`;
}

function outcome(hand: Hand): string {
  if (hand.payout === undefined) return "";
  return hand.payout > hand.bet ? "is-win" : hand.payout === hand.bet ? "is-push" : "is-loss";
}

/** Recouvrement des cartes : une main ne dépasse jamais deux largeurs de carte. */
const shiftFor = (cards: number) => (cards < 2 ? 0 : 1 - Math.min(0.5, 1 / (cards - 1)));

const ICONS: Record<Panel | "plein" | "reduire", React.ReactNode> = {
  tableau: <path d="M4 5h16v14H4zM4 10h16M4 14.5h16M9 5v14" />,
  stats: <path d="M5 20v-6M12 20V4M19 20v-10" />,
  reglages: <path d="M4 7h9M19 7h1M4 17h1M11 17h9M16 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
  plein: <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />,
  reduire: <path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5" />,
};

function IconButton({ icon, label, onClick }: { icon: keyof typeof ICONS; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label={label} title={label} className="jeu-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {ICONS[icon]}
      </svg>
    </button>
  );
}

export default function BlackjackGame({ defaultMode = "libre" }: { defaultMode?: Mode }) {
  const arc = useId();
  const shoe = useRef<Card[]>([]);
  const timers = useRef<number[]>([]);
  const [ready, setReady] = useState(false);
  const [stats, setStats] = useState<Stats>(EMPTY);
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [rules, setRules] = useState<GameRules>("fr");
  const [bets, setBets] = useState<Bets>(FIRST_BETS);
  const [undo, setUndo] = useState<Bets[]>([]);
  const [target, setTarget] = useState<Spot>({ seat: CENTER, kind: "main" });
  const [lastChip, setLastChip] = useState(25);
  const [round, setRound] = useState<Round | null>(null);
  const [sides, setSides] = useState<SideResult[]>([]);
  const [view, setView] = useState<View>(IDLE);
  const [feedback, setFeedback] = useState<{ good: boolean; text: string } | null>(null);
  const [hinted, setHinted] = useState(false);
  const [daily, setDaily] = useState<Daily | null>(null);
  const [dailyRun, setDailyRun] = useState({ chips: START_CHIPS, played: 0 });
  const [toast, setToast] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [full, setFull] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);

  /** Reprend une partie libre interrompue par un rechargement de page. */
  const resume = useCallback(() => {
    const game = load<SavedGame>("bj_partie");
    if (!game?.round || game.round.phase === "over") return;
    shoe.current = game.shoe;
    setRules(game.rules);
    setRound(game.round);
    setSides(game.sides);
    setView({ dealt: true, dealer: game.round.dealer.length, hole: false, settled: false });
  }, []);

  useEffect(() => {
    const saved = { ...EMPTY, ...load<Partial<Stats>>("bj_stats") };
    setStats({ ...saved, peak: Math.max(saved.peak, saved.chips) });
    setDaily(load<Daily>("bj_daily"));
    if (defaultMode === "defi") shoe.current = createShoe(seededRandom(parisDate()));
    else resume();
    setReady(true);
    return () => timers.current.forEach(clearTimeout);
  }, [defaultMode, resume]);

  useEffect(() => {
    if (!full) return;
    const onEscape = (e: KeyboardEvent) => e.key === "Escape" && !document.querySelector("dialog[open]") && setFull(false);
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

  useEffect(() => {
    if (toast.length === 0 || !view.settled) return;
    const timer = window.setTimeout(() => setToast([]), 5000);
    return () => clearTimeout(timer);
  }, [toast, view.settled]);

  const isDaily = mode === "defi";
  const chips = isDaily ? dailyRun.chips : stats.chips;
  const phase = round?.phase ?? "bet";
  const between = phase === "bet" || (phase === "over" && view.settled);
  const dailyOver = isDaily && between && (dailyRun.played >= DAILY_HANDS || chips < MIN_BET);
  const withSides = stats.sides && !isDaily;
  const wager = fit(bets, chips, withSides);
  const stake = total(wager);
  // Les gains sont déjà en banque, mais ne s'affichent qu'une fois les cartes retournées.
  const hiddenGain = (view.dealt ? 0 : sum(sides.map((side) => side.payout))) + (round && phase === "over" && !view.settled ? roundPayout(round) : 0);
  const step = stats.fast ? 80 : 190;

  const draw = () => {
    if (shoe.current.length === 0) shoe.current = createShoe();
    return shoe.current.pop()!;
  };

  /** Dévoile le coup : distribution, puis carte cachée, tirages du croupier et règlement. */
  const reveal = (next: Round, fresh: boolean) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const sound = (play: () => void) => stats.sound && play();
    const at = (delay: number, run: () => void) => timers.current.push(window.setTimeout(run, delay));
    const visible = next.rules === "us" ? 2 : 1;
    const seats = new Set(next.hands.map((hand) => hand.seat)).size;
    let time = fresh ? (seats * 2 + visible) * step + 250 : 0;
    setView({ dealt: !fresh, dealer: visible, hole: false, settled: false });
    if (fresh) {
      for (let i = 0; i < seats * 2 + visible; i++) at(i * step, () => sound(playCard));
      at(time, () => setView((v) => ({ ...v, dealt: true })));
    }
    if (next.phase !== "over") return;
    time += step * 2.5;
    if (visible === 2) at(time, () => { sound(playFlip); setView((v) => ({ ...v, hole: true })); });
    for (let count = visible + 1; count <= next.dealer.length; count++) {
      time += count === visible + 1 && visible === 1 ? 0 : step * 3.2;
      at(time, () => { sound(playCard); setView((v) => ({ ...v, dealer: count })); });
    }
    time += step * 2.8;
    at(time, () => {
      const net = roundNet(next, []);
      sound(next.hands.some((hand) => hand.result === "Blackjack !") ? playBlackjackWin : net > 0 ? playWin : net < 0 ? playLose : playPush);
      setView((v) => ({ ...v, hole: true, settled: true }));
    });
  };

  const applyRound = (next: Round, bank: number, results: SideResult[], move?: { good: boolean }) => {
    const over = next.phase === "over";
    const chipsAfter = bank + (over ? roundPayout(next) : 0);
    let updated: Stats = { ...stats, chips: isDaily ? stats.chips : chipsAfter };
    if (move) {
      updated = { ...updated, moves: updated.moves + 1, good: updated.good + (move.good ? 1 : 0), goodRun: move.good ? updated.goodRun + 1 : 0 };
    }
    let entry = daily;
    if (over) {
      updated = recordRound(updated, next, roundNet(next, results), isDaily ? null : chipsAfter);
      if (isDaily && (dailyRun.played + 1 >= DAILY_HANDS || chipsAfter < MIN_BET)) entry = completeDaily(chipsAfter);
    }
    const won = newTrophies(updated, next, entry);
    if (won.length > 0) {
      updated = { ...updated, trophies: [...updated.trophies, ...won.map((trophy) => trophy.id)] };
      setToast(won.map((trophy) => trophy.name));
    }
    setRound(next);
    setHinted(false);
    setStats(updated);
    if (isDaily) setDailyRun({ chips: chipsAfter, played: dailyRun.played + (over ? 1 : 0) });
    else save("bj_partie", over ? null : ({ round: next, sides: results, rules, shoe: shoe.current } satisfies SavedGame));
  };

  const completeDaily = (result: number): Daily | null => {
    const today = parisDate();
    if (daily?.date === today) return daily;
    const entry = { date: today, chips: result, streak: daily?.date === parisDate(1) ? daily.streak + 1 : 1 };
    setDaily(entry);
    save("bj_daily", entry);
    track("defi_termine", { jetons: result, serie: entry.streak });
    return entry;
  };

  const clearTable = () => {
    setRound(null);
    setSides([]);
    setView(IDLE);
    setFeedback(null);
  };

  const changeMode = (next: Mode) => {
    if (!between || next === mode) return;
    setMode(next);
    clearTable();
    setBets(FIRST_BETS);
    setUndo([]);
    setTarget({ seat: CENTER, kind: "main" });
    if (next === "defi") {
      shoe.current = createShoe(seededRandom(parisDate()));
      setRules("fr");
      setDailyRun({ chips: START_CHIPS, played: 0 });
    } else {
      shoe.current = [];
      resume();
    }
  };

  const canDeal = ready && between && !dailyOver && wager.main.some((bet) => bet > 0) && wager.main.every((bet) => bet === 0 || bet >= MIN_BET);

  const deal = () => {
    if (!canDeal) return;
    if (!isDaily && shoe.current.length < RESHUFFLE_AT) shoe.current = createShoe();
    if (stats.hands === 0) track("premiere_partie");
    if (isDaily && dailyRun.played === 0) track("defi_commence");
    track("main_jouee", { mode, regles: rules, emplacements: wager.main.filter((bet) => bet > 0).length });
    setFeedback(null);
    setToast([]);
    setBets(wager);
    setUndo([]);
    const next = startRound(rules, wager.main, draw);
    const results = SIDES.flatMap((kind) =>
      next.hands.flatMap((hand) => (wager[kind][hand.seat] > 0 ? [settleSide(kind, hand.seat, wager[kind][hand.seat], hand.cards, next.dealer[0])] : [])),
    );
    setSides(results);
    applyRound(next, chips - stake + sum(results.map((side) => side.payout)), results);
    reveal(next, true);
  };

  const play = (move: Move) => {
    if (!round || !view.dealt || !available(round, chips)[move]) return;
    const best = advise(round, chips);
    const good = move === best;
    setFeedback({
      good,
      text: good ? `Bon choix : ${MOVE_LABELS[move].toLowerCase()}.` : `La stratégie conseillait : ${MOVE_LABELS[best].toLowerCase()}.`,
    });
    if (stats.sound && move !== "R" && move !== "Ab") playCard();
    const { round: next, cost } = act(round, move, draw);
    // Une décision soufflée par l'aide ne compte pas dans la précision.
    applyRound(next, chips - cost, sides, hinted ? undefined : { good });
    if (next.phase === "over") reveal(next, false);
  };

  const insure = (take: boolean) => {
    if (!round) return;
    setFeedback({
      good: !take,
      text: take ? "L'assurance est perdante en moyenne : la stratégie conseille de la refuser." : "Bon choix : l'assurance est perdante en moyenne.",
    });
    const next = decideInsurance(round, take, draw);
    applyRound(next, chips - next.insurance, sides);
    if (next.phase === "over") reveal(next, false);
  };

  const place = (spot: Spot, value: number) => {
    const room = Math.floor(chips) - stake;
    if (room <= 0 || (spot.kind !== "main" && wager.main[spot.seat] === 0)) return;
    if (stats.sound) playChip();
    setUndo([...undo, wager]);
    setBets({ ...wager, [spot.kind]: wager[spot.kind].map((bet, seat) => (seat === spot.seat ? bet + Math.min(value, room) : bet)) });
  };

  const tapSpot = (spot: Spot) => {
    const selected = target.seat === spot.seat && target.kind === spot.kind;
    setTarget(spot);
    if (selected || wager[spot.kind][spot.seat] === 0) place(spot, lastChip);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || panel || (e.target as HTMLElement).closest("input, textarea, select")) return;
      const move = KEYS[e.key.toLowerCase()];
      if (move && phase === "play") play(move);
      if (e.key === "Enter" && e.target === document.body && round && between) deal();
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

  const update = (change: Partial<Stats>) => setStats((s) => ({ ...s, ...change }));
  const can = round && phase === "play" ? available(round, chips) : null;
  const best = can && round ? advise(round, chips) : null;
  const hand = round?.hands[round.active];
  const dealerCards = round?.dealer.slice(0, view.dealer) ?? [];
  const holeHidden = rules === "us" && !view.hole;
  const net = round && phase === "over" ? roundNet(round, sides) : 0;
  const sideWins = sides.filter((side) => side.payout > 0);
  const accuracy = stats.moves > 0 ? Math.round((100 * stats.good) / stats.moves) : null;
  const playedToday = daily?.date === parisDate();

  const current = (() => {
    if (!round || !hand || phase !== "play" || !can) return undefined;
    const { total: points, soft } = handTotal(hand.cards);
    return { ...chartRow(rules, { total: points, soft, pair: can.Sp ? cardValue(hand.cards[0]) : undefined }), up: cardValue(round.dealer[0]) };
  })();

  const message = (() => {
    if (!ready) return "";
    if (dailyOver) return daily ? `Score retenu aujourd'hui : ${number(daily.chips)} jetons. Série : ${daily.streak} jour${daily.streak > 1 ? "s" : ""}.` : "";
    if (phase === "bet") {
      if (chips < MIN_BET) return "Vous n'avez plus de jetons. Reprenez-en gratuitement.";
      if (isDaily && dailyRun.played === 0) {
        return playedToday
          ? `Score retenu aujourd'hui : ${number(daily!.chips)} jetons. Rejouez pour vous entraîner, il ne changera pas.`
          : `${DAILY_HANDS} mains, ${number(START_CHIPS)} jetons, le même sabot pour tout le monde.`;
      }
      return "Choisissez votre mise, puis distribuez.";
    }
    if (!view.dealt) return "Les jeux sont faits.";
    if (phase === "insurance") return "Le croupier montre un As. Prendre l'assurance ?";
    if (phase === "over" && !view.settled) return "Le croupier joue.";
    if (phase === "over") return net > 0 ? `Vous gagnez ${number(net)} jetons.` : net < 0 ? `Vous perdez ${number(-net)} jetons.` : "Vous récupérez votre mise.";
    return round!.hands.length > 1 ? `Main ${round!.active + 1} sur ${round!.hands.length}, à vous.` : "À vous de jouer.";
  })();

  const tab = (active: boolean) => `min-h-11 px-2 sm:px-3 rounded-lg text-sm font-semibold transition-colors disabled:opacity-60 ${active ? "bg-white text-card-black" : "text-white hover:bg-white/10"}`;
  const primary = "jeu-btn bg-accent text-card-black hover:bg-accent-light";
  const plain = "jeu-btn border border-white/45 text-white hover:bg-white/10";

  const spot = (seat: number, kind: Spot["kind"]) => {
    const amount = wager[kind][seat];
    const selected = target.seat === seat && target.kind === kind;
    const name = kind === "main" ? (isDaily ? "Votre mise" : `Emplacement ${seat + 1}`) : `${SIDE_NAMES[kind]}, emplacement ${seat + 1}`;
    return (
      <button
        key={kind}
        onClick={() => tapSpot({ seat, kind })}
        disabled={kind !== "main" && wager.main[seat] === 0}
        aria-pressed={selected}
        aria-label={`${name} : ${amount > 0 ? `${amount} jetons` : "vide"}`}
        className={`jeu-spot ${kind === "main" ? "is-main" : "is-side"} ${selected ? "is-target" : ""}`}
      >
        {amount > 0 ? <ChipStack amount={amount} /> : <span className="jeu-spot-name">{kind === "main" ? "+" : SIDE_NAMES[kind]}</span>}
        {amount > 0 && <span className="jeu-amount">{number(amount)}</span>}
      </button>
    );
  };

  return (
    <section id="jouer" aria-label="Table de blackjack gratuite" className={full ? "jeu is-full" : "jeu scroll-mt-24 mb-10"} data-theme={stats.theme}>
      <div className="jeu-top">
        <div role="group" aria-label="Mode de jeu" className="flex gap-1">
          {(["libre", "defi"] as Mode[]).map((m) => (
            <button key={m} onClick={() => changeMode(m)} disabled={!between} aria-pressed={mode === m} className={tab(mode === m)}>
              {m === "libre" ? <><span className="max-sm:hidden">Partie </span><span className="max-sm:capitalize">libre</span></> : <>Défi<span className="max-sm:hidden"> du jour</span></>}
            </button>
          ))}
        </div>
        <div className="flex ml-auto">
          <IconButton icon="tableau" label="Tableau de stratégie" onClick={() => setPanel("tableau")} />
          <IconButton icon="stats" label="Statistiques et trophées" onClick={() => setPanel("stats")} />
          <IconButton icon="reglages" label="Réglages" onClick={() => setPanel("reglages")} />
          <IconButton icon={full ? "reduire" : "plein"} label={full ? "Quitter le plein écran" : "Plein écran"} onClick={toggleFull} />
        </div>
      </div>

      <div className="jeu-felt">
        <div className="jeu-hud">
          <p>
            Jetons
            <strong>{number(chips - hiddenGain)}</strong>
          </p>
          <p className="text-right">
            {isDaily ? "Main" : accuracy !== null ? "Précision" : ""}
            <strong>{isDaily ? `${Math.min(dailyRun.played + (between && phase !== "over" ? 1 : phase === "over" ? 0 : 1), DAILY_HANDS)}/${DAILY_HANDS}` : accuracy !== null ? `${accuracy} %` : ""}</strong>
          </p>
        </div>
        <div className="jeu-shoe" aria-hidden="true" />

        <div className="jeu-dealer">
          <p className="jeu-dealer-name">
            Croupier
            {round && view.dealt && !(holeHidden && dealerCards.length > 1) && <strong>{totalLabel({ cards: dealerCards })}</strong>}
          </p>
          <div className="jeu-cards">
            {dealerCards.map((card, i) => {
              const seats = new Set(round!.hands.map((h) => h.seat)).size;
              return <TableCard key={i} card={card} hidden={holeHidden && i === 1} delay={i === 0 ? seats * step : i === 1 && rules === "us" ? (2 * seats + 1) * step : 0} shift={i > 0 ? (dealerCards.length > 3 ? 0.5 : -0.08) : 0} />;
            })}
          </div>
        </div>

        <svg className="jeu-arc" viewBox="0 0 600 74" aria-hidden="true">
          <path id={`${arc}a`} d="M40 8Q300 66 560 8" fill="none" />
          <path id={`${arc}b`} d="M90 34Q300 82 510 34" fill="none" />
          <text className="jeu-arc-main"><textPath href={`#${arc}a`} startOffset="50%">LE BLACKJACK EST PAYÉ 3 POUR 2</textPath></text>
          <text className="jeu-arc-sub"><textPath href={`#${arc}b`} startOffset="50%">{rules === "fr" ? "Le croupier reste sur 17" : "Le croupier tire sur 17 souple"}</textPath></text>
        </svg>
        <p className="sr-only">Le blackjack est payé 3 pour 2. {rules === "fr" ? "Le croupier reste sur 17." : "Le croupier tire sur 17 souple."}</p>

        {round ? (
          <div className="jeu-hands" style={{ "--n": round.hands.length } as React.CSSProperties}>
            {round.hands.map((h, i) => {
              const order = round.hands.findIndex((x) => x.seat === h.seat);
              const seats = new Set(round.hands.map((x) => x.seat)).size;
              const active = phase === "play" && view.dealt && i === round.active;
              return (
                <div key={`${h.seat}-${i - order}`} className={`jeu-hand ${active && round.hands.length > 1 ? "is-active" : ""} ${view.settled ? outcome(h) : ""}`}>
                  <div className="jeu-cards">
                    {h.cards.map((card, j) => (
                      <TableCard key={`${h.fromSplit}-${j}`} card={card} delay={j < 2 && !h.fromSplit ? (order + j * (seats + 1)) * step : 0} shift={j > 0 ? shiftFor(h.cards.length) : 0} />
                    ))}
                    {view.settled && h.result && <strong className="jeu-result">{h.result}</strong>}
                  </div>
                  <p className="jeu-total"><strong className={view.dealt ? "" : "invisible"}>{totalLabel(h)}</strong></p>
                  <p className="jeu-bet"><ChipStack amount={h.bet} /><span><span className="sr-only">Mise </span>{number(h.bet)}</span></p>
                </div>
              );
            })}
          </div>
        ) : dailyOver ? null : (
          <div className="jeu-spots">
            {(isDaily ? [CENTER] : SEATS).map((seat) => (
              <div key={seat} className="jeu-seat">
                {withSides && <div className="flex gap-1.5">{SIDES.map((kind) => spot(seat, kind))}</div>}
                {spot(seat, "main")}
              </div>
            ))}
          </div>
        )}

        {round && view.dealt && sides.length > 0 && (
          <p className="jeu-sides">
            {sideWins.length > 0 ? sideWins.map((side) => `${side.label} : +${number(side.payout - side.bet)}`).join(" · ") : `Paris annexes perdus : −${number(sum(sides.map((side) => side.bet)))}`}
          </p>
        )}
        {view.settled && toast.length > 0 && <p role="status" className="jeu-toast">Trophée obtenu : {toast.join(", ")}</p>}
      </div>

      <div className="jeu-console">
        <div aria-live="polite" className="jeu-message">
          <p className="font-semibold">{message}</p>
          {round && view.dealt && phase !== "insurance" && stats.coach && feedback && (
            <p className={`text-sm ${feedback.good ? "text-accent-light" : "text-white"}`}>{feedback.text}</p>
          )}
        </div>

        <div className="jeu-actions">
          {phase === "insurance" && view.dealt && round && (
            <div className="jeu-row">
              <button onClick={() => insure(false)} className={primary}>Refuser</button>
              <button onClick={() => insure(true)} disabled={chips < insuranceCost(round)} className={plain}>Assurer ({number(insuranceCost(round))})</button>
            </div>
          )}

          {can && view.dealt && (
            <>
              <div className={`jeu-moves ${rules === "us" ? "is-us" : ""}`}>
                {ORDER.filter((move) => move !== "Ab" || rules === "us").map((move) => (
                  <button
                    key={move}
                    onClick={() => play(move)}
                    disabled={!can[move]}
                    className={`${move === "T" ? primary : move === "R" ? "jeu-btn bg-white text-card-black hover:bg-gray-200" : plain} ${hinted && move === best ? "is-hint" : ""}`}
                  >
                    {MOVE_LABELS[move]}
                  </button>
                ))}
              </div>
              {!isDaily && (
                <button onClick={() => setHinted(true)} disabled={hinted} className="jeu-link">
                  {hinted ? `Le tableau conseille : ${MOVE_LABELS[best!].toLowerCase()}` : "Voir le meilleur coup"}
                </button>
              )}
            </>
          )}

          {dailyOver && (
            <div className="jeu-row">
              <button onClick={share} className={primary}>{copied ? "Copié" : "Partager mon score"}</button>
              <button onClick={() => changeMode("libre")} className={plain}>Partie libre</button>
            </div>
          )}

          {between && !dailyOver && chips < MIN_BET && (
            <div className="jeu-row">
              <button onClick={() => { clearTable(); setBets(FIRST_BETS); update({ chips: START_CHIPS }); }} className={primary}>Reprendre {number(START_CHIPS)} jetons</button>
            </div>
          )}

          {phase === "over" && between && !dailyOver && chips >= MIN_BET && (
            <div className="jeu-row">
              <button onClick={clearTable} className={plain}>Changer la mise</button>
              <button onClick={deal} className={primary}>Rejouer ({number(stake)})</button>
            </div>
          )}

          {phase === "bet" && !dailyOver && chips >= MIN_BET && (
            <>
              <div role="group" aria-label="Ajouter à la mise" className="flex justify-center gap-4">
                {CHIPS.map(({ value, color }) => (
                  <button key={value} onClick={() => { setLastChip(value); place(target, value); }} disabled={chips - stake < value} aria-label={`Ajouter ${value}`} className="jeu-chip-btn">
                    <Chip value={value} color={color} />
                  </button>
                ))}
              </div>
              <div className="jeu-row is-bet">
                <button onClick={() => { setUndo([...undo, wager]); setBets(NO_BETS); setTarget({ seat: isDaily ? CENTER : target.seat, kind: "main" }); }} disabled={stake === 0} className={plain}>Effacer</button>
                <button onClick={() => { setBets(undo[undo.length - 1]); setUndo(undo.slice(0, -1)); }} disabled={undo.length === 0} className={plain}>Annuler</button>
                <button onClick={deal} disabled={!canDeal} className={primary}>Distribuer{stake > 0 && ` (${number(stake)})`}</button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="jeu-foot">
        {!isDaily && (
          <div role="group" aria-label="Règles de la table" className="flex gap-1">
            {(["fr", "us"] as GameRules[]).map((r) => (
              <button key={r} onClick={() => { if (r !== rules) { setRules(r); clearTable(); } }} disabled={!between} aria-pressed={rules === r} className={tab(rules === r)}>
                <span className="max-sm:hidden">Règles </span><span className="max-sm:capitalize">{r === "fr" ? "françaises" : "américaines"}</span>
              </button>
            ))}
          </div>
        )}
        {!isDaily && (
          <button onClick={() => update({ sides: !stats.sides })} disabled={!between} aria-pressed={stats.sides} className={tab(stats.sides)}>
            Paris annexes
          </button>
        )}
        <p>
          Jetons fictifs sans valeur, aucun gain réel. Réservé aux plus de 18 ans.
          <span className="jeu-keys"> Clavier : T tirer, R rester, D doubler, S séparer, Entrée rejouer.</span>
        </p>
      </div>

      {panel && (
        <Sheet title={panel === "tableau" ? "Tableau de stratégie" : panel === "stats" ? "Vos statistiques" : "Réglages"} onClose={() => setPanel(null)}>
          {panel === "tableau" && <ChartPanel rules={rules} current={current} />}
          {panel === "stats" && <StatsPanel stats={stats} canReset={between && !isDaily} onReset={() => { setStats(resetStats(stats)); clearTable(); setBets(FIRST_BETS); }} />}
          {panel === "reglages" && <SettingsPanel stats={stats} update={update} />}
        </Sheet>
      )}
    </section>
  );
}
