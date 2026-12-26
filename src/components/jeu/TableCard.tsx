import type { Card } from "@/lib/blackjack";

const NAMES: Record<string, string> = { A: "As", V: "Valet", D: "Dame", R: "Roi" };
const SUIT_NAMES: Record<Card["suit"], string> = { "♠": "pique", "♥": "cœur", "♦": "carreau", "♣": "trèfle" };
const PATHS: Record<Card["suit"], string> = {
  "♠": "M12 2C9 6 3 9.5 3 14.2A4.3 4.3 0 0 0 10.6 17C10.5 19 9.7 20.7 8.2 22H15.8C14.3 20.7 13.5 19 13.4 17A4.3 4.3 0 0 0 21 14.2C21 9.5 15 6 12 2Z",
  "♥": "M12 21.5C5 16 2 12.5 2 8.3A5.2 5.2 0 0 1 12 6.2A5.2 5.2 0 0 1 22 8.3C22 12.5 19 16 12 21.5Z",
  "♦": "M12 1.8L20 12L12 22.2L4 12Z",
  "♣": "M12 2A4.6 4.6 0 0 0 8.3 9.4A4.6 4.6 0 1 0 10.7 16.6C10.6 18.8 9.8 20.6 8.2 22H15.8C14.2 20.6 13.4 18.8 13.3 16.6A4.6 4.6 0 1 0 15.7 9.4A4.6 4.6 0 0 0 12 2Z",
};

export function Suit({ suit, className }: { suit: Card["suit"]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={PATHS[suit]} />
    </svg>
  );
}

/** Carte de la table de jeu. Sa largeur suit la variable CSS --cw. */
export default function TableCard({ card, hidden, delay = 0, shift = 0 }: { card: Card; hidden?: boolean; delay?: number; /** Part de la carte précédente recouverte. */ shift?: number }) {
  const red = card.suit === "♥" || card.suit === "♦";
  const figure = "VDR".includes(card.rank);
  return (
    <div
      role="img"
      aria-label={hidden ? "Carte cachée" : `${NAMES[card.rank] ?? card.rank} de ${SUIT_NAMES[card.suit]}`}
      className="jeu-card"
      style={{ animationDelay: `${delay}ms`, marginLeft: shift ? `calc(var(--cw) * -${shift.toFixed(3)})` : undefined }}
    >
      <div className={`jeu-card-in ${hidden ? "is-down" : ""}`}>
        <div className={`jeu-face ${red ? "is-red" : ""}`}>
          {!hidden && (
            <>
              <span className="jeu-index">
                {card.rank}
                <Suit suit={card.suit} />
              </span>
              {figure ? (
                <span className="jeu-figure" aria-hidden="true">
                  {card.rank}
                  <Suit suit={card.suit} />
                </span>
              ) : (
                <Suit suit={card.suit} className="jeu-pip" />
              )}
            </>
          )}
        </div>
        <div className="jeu-back" />
      </div>
    </div>
  );
}
