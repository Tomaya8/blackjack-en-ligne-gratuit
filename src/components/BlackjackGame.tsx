"use client";

import { useRef, useState } from "react";
import {
  basicStrategy,
  createShoe,
  handTotal,
  isBlackjack,
  isPair,
  type Card,
  type Move,
} from "@/lib/blackjack";

const START_CHIPS = 1000;
const BETS = [10, 25, 50, 100];
const RESHUFFLE_AT = 78;

const MOVE_LABELS: Record<Move, string> = {
  T: "Tirer",
  R: "Rester",
  D: "Doubler",
  Sp: "Séparer",
};

type Hand = { cards: Card[]; bet: number; done: boolean; result?: string };
type Phase = "bet" | "play" | "over";

function CardView({ card, hidden }: { card?: Card; hidden?: boolean }) {
  if (hidden || !card) {
    return (
      <div
        role="img"
        aria-label="Carte cachée"
        className="w-14 h-20 sm:w-16 sm:h-24 rounded-lg border-2 border-white bg-primary-light shadow-md"
      />
    );
  }
  const red = card.suit === "♥" || card.suit === "♦";
  return (
    <div
      role="img"
      aria-label={`${card.rank} ${card.suit}`}
      className={`w-14 h-20 sm:w-16 sm:h-24 rounded-lg bg-white shadow-md flex flex-col items-center justify-center font-bold ${red ? "text-card-red" : "text-card-black"}`}
    >
      <span className="text-xl leading-none">{card.rank}</span>
      <span className="text-2xl leading-none mt-1">{card.suit}</span>
    </div>
  );
}

function totalLabel(cards: Card[]): string {
  if (isBlackjack(cards)) return "Blackjack";
  const { total, soft } = handTotal(cards);
  return soft && total < 21 ? `${total - 10} ou ${total}` : `${total}`;
}

export default function BlackjackGame() {
  const shoe = useRef<Card[]>([]);
  const [phase, setPhase] = useState<Phase>("bet");
  const [chips, setChips] = useState(START_CHIPS);
  const [bet, setBet] = useState(25);
  const [dealer, setDealer] = useState<Card[]>([]);
  const [hands, setHands] = useState<Hand[]>([]);
  const [active, setActive] = useState(0);
  const [coach, setCoach] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState({ good: 0, total: 0 });

  const draw = () => {
    if (shoe.current.length === 0) shoe.current = createShoe();
    return shoe.current.pop()!;
  };

  const settle = (finalHands: Hand[], dealerCards: Card[], bank: number) => {
    const wasSplit = finalHands.length > 1;
    const playerBlackjack = !wasSplit && isBlackjack(finalHands[0].cards);
    const cards = [...dealerCards];
    const needsDealer =
      !playerBlackjack && finalHands.some((hand) => handTotal(hand.cards).total <= 21);
    // Le croupier tire jusqu'à 17 et reste sur 17 souple.
    while (needsDealer && handTotal(cards).total < 17) cards.push(draw());

    const dealerTotal = handTotal(cards).total;
    const dealerBlackjack = isBlackjack(cards);
    let payout = 0;
    const settled = finalHands.map((hand) => {
      const { total } = handTotal(hand.cards);
      let result: string;
      if (total > 21) {
        result = "Sauté : perdu";
      } else if (playerBlackjack && !dealerBlackjack) {
        result = "Blackjack ! Payé 3:2";
        payout += hand.bet * 2.5;
      } else if (dealerBlackjack && !playerBlackjack) {
        result = "Blackjack du croupier : perdu";
      } else if (dealerTotal > 21 || total > dealerTotal) {
        result = "Gagné";
        payout += hand.bet * 2;
      } else if (total === dealerTotal) {
        result = "Égalité";
        payout += hand.bet;
      } else {
        result = "Perdu";
      }
      return { ...hand, done: true, result };
    });

    setDealer(cards);
    setHands(settled);
    setChips(bank + payout);
    setPhase("over");
  };

  const deal = () => {
    if (chips < bet) return;
    if (shoe.current.length < RESHUFFLE_AT) shoe.current = createShoe();
    const player = [draw(), draw()];
    const house = [draw(), draw()];
    const hand: Hand = { cards: player, bet, done: false };
    const bank = chips - bet;
    setFeedback("");
    setActive(0);
    setChips(bank);
    setDealer(house);
    setHands([hand]);
    setPhase("play");
    if (isBlackjack(player) || isBlackjack(house)) settle([hand], house, bank);
  };

  const current = hands[active];
  const can = {
    double: phase === "play" && current?.cards.length === 2 && chips >= current.bet,
    split:
      phase === "play" &&
      hands.length === 1 &&
      !!current &&
      isPair(current.cards) &&
      chips >= current.bet,
  };
  const advice = phase === "play" && current ? basicStrategy(current.cards, dealer[0], can) : null;

  const play = (move: Move) => {
    if (phase !== "play" || !current || !advice) return;
    const good = move === advice;
    setScore((s) => ({ good: s.good + (good ? 1 : 0), total: s.total + 1 }));
    setFeedback(
      good
        ? `Bon choix : ${MOVE_LABELS[move].toLowerCase()}.`
        : `La stratégie de base conseillait : ${MOVE_LABELS[advice].toLowerCase()}.`,
    );

    let bank = chips;
    let next = [...hands];
    if (move === "Sp") {
      bank -= current.bet;
      const aces = current.cards[0].rank === "A";
      next = current.cards.map((card) => {
        const cards = [card, draw()];
        return { cards, bet: current.bet, done: aces || handTotal(cards).total === 21 };
      });
    } else if (move === "R") {
      next[active] = { ...current, done: true };
    } else {
      const cards = [...current.cards, draw()];
      if (move === "D") bank -= current.bet;
      next[active] = {
        cards,
        bet: move === "D" ? current.bet * 2 : current.bet,
        done: move === "D" || handTotal(cards).total >= 21,
      };
    }

    setChips(bank);
    setHands(next);
    const following = next.findIndex((hand) => !hand.done);
    if (following === -1) settle(next, dealer, bank);
    else setActive(following);
  };

  const buttonClass =
    "min-h-11 px-4 py-2 rounded-lg font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
  const broke = phase !== "play" && chips < BETS[0];

  return (
    <section
      id="jouer"
      aria-label="Jeu de blackjack gratuit"
      className="bg-felt text-white rounded-2xl p-4 sm:p-6 mb-10 shadow-lg scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-sm">
        <p>
          Jetons fictifs : <strong className="text-accent-light">{chips}</strong>
        </p>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={coach}
            onChange={(e) => setCoach(e.target.checked)}
            className="w-4 h-4 accent-accent"
          />
          Aide stratégie
        </label>
      </div>

      <div className="min-h-32">
        <p className="text-sm opacity-80 mb-2">
          Croupier
          {phase === "over" && ` : ${totalLabel(dealer)}`}
        </p>
        <div className="flex flex-wrap gap-2">
          {phase === "bet" ? (
            <>
              <CardView hidden />
              <CardView hidden />
            </>
          ) : (
            dealer.map((card, i) => (
              <CardView key={i} card={card} hidden={phase === "play" && i === 1} />
            ))
          )}
        </div>
      </div>

      <div className="min-h-36 mt-4 flex flex-wrap gap-6">
        {phase === "bet" && (
          <div>
            <p className="text-sm opacity-80 mb-2">Vous</p>
            <div className="flex gap-2">
              <CardView hidden />
              <CardView hidden />
            </div>
          </div>
        )}
        {hands.map((hand, i) => (
          <div
            key={i}
            className={
              hands.length > 1 && phase === "play" && i === active
                ? "outline-2 outline-accent outline-offset-4 rounded-lg"
                : ""
            }
          >
            <p className="text-sm opacity-80 mb-2">
              {hands.length > 1 ? `Main ${i + 1}` : "Vous"} : {totalLabel(hand.cards)} (mise {hand.bet})
            </p>
            <div className="flex flex-wrap gap-2">
              {hand.cards.map((card, j) => (
                <CardView key={j} card={card} />
              ))}
            </div>
            {hand.result && <p className="mt-2 font-bold text-accent-light">{hand.result}</p>}
          </div>
        ))}
      </div>

      <div aria-live="polite" className="min-h-6 my-4 text-sm">
        {coach && feedback}
        {coach && phase === "play" && !feedback && "À vous de jouer."}
      </div>

      {phase === "play" ? (
        <div className="grid grid-cols-2 sm:flex gap-3">
          <button onClick={() => play("T")} className={`${buttonClass} bg-accent text-card-black hover:bg-accent-light`}>
            Tirer
          </button>
          <button onClick={() => play("R")} className={`${buttonClass} bg-white text-card-black hover:bg-gray-200`}>
            Rester
          </button>
          <button onClick={() => play("D")} disabled={!can.double} className={`${buttonClass} border border-white/50 hover:bg-white/10`}>
            Doubler
          </button>
          <button onClick={() => play("Sp")} disabled={!can.split} className={`${buttonClass} border border-white/50 hover:bg-white/10`}>
            Séparer
          </button>
        </div>
      ) : broke ? (
        <button onClick={() => setChips(START_CHIPS)} className={`${buttonClass} bg-accent text-card-black hover:bg-accent-light`}>
          Recommencer avec {START_CHIPS} jetons
        </button>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <div role="group" aria-label="Mise" className="flex gap-2">
            {BETS.map((value) => (
              <button
                key={value}
                onClick={() => setBet(value)}
                aria-pressed={bet === value}
                disabled={chips < value}
                className={`min-w-11 min-h-11 px-2 rounded-full border-2 font-bold text-sm disabled:opacity-40 ${bet === value ? "bg-accent text-card-black border-accent" : "border-white/50 hover:bg-white/10"}`}
              >
                {value}
              </button>
            ))}
          </div>
          <button onClick={deal} disabled={chips < bet} className={`${buttonClass} bg-accent text-card-black hover:bg-accent-light`}>
            {phase === "over" ? "Nouvelle main" : "Distribuer"}
          </button>
        </div>
      )}

      <p className="text-xs opacity-70 mt-5">
        {score.total > 0 && `Décisions conformes à la stratégie de base : ${score.good} sur ${score.total}. `}
        6 jeux de cartes, le croupier reste sur 17 souple, blackjack payé 3:2, une séparation par main.
        Jetons sans valeur, aucun gain réel. Réservé aux plus de 18 ans.
      </p>
    </section>
  );
}
