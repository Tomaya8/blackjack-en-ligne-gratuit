import type { Card } from "@/lib/blackjack";

const NAMES: Record<string, string> = { A: "As", V: "Valet", D: "Dame", R: "Roi" };
const SUIT_NAMES: Record<Card["suit"], string> = { "♠": "pique", "♥": "cœur", "♦": "carreau", "♣": "trèfle" };

const SIZE = "w-[3.4rem] h-[4.8rem] sm:w-[4.6rem] sm:h-[6.5rem] rounded-lg shrink-0";

export default function PlayingCard({
  card,
  hidden,
  delay = 0,
  overlap,
}: {
  card?: Card;
  hidden?: boolean;
  delay?: number;
  overlap?: boolean;
}) {
  const style = { animationDelay: `${delay}ms` };
  const shift = overlap ? "-ml-7 sm:-ml-9" : "";
  if (hidden || !card) {
    return (
      <div role="img" aria-label="Carte cachée" style={style} className={`bj-card bj-back ${SIZE} ${shift}`} />
    );
  }
  const red = card.suit === "♥" || card.suit === "♦";
  return (
    <div
      role="img"
      aria-label={`${NAMES[card.rank] ?? card.rank} de ${SUIT_NAMES[card.suit]}`}
      style={style}
      className={`bj-card bg-white relative select-none ${SIZE} ${shift} ${red ? "text-card-red" : "text-card-black"}`}
    >
      <span className="absolute top-1 left-1.5 text-sm sm:text-lg font-bold leading-none text-center">
        {card.rank}
        <span className="block text-xs sm:text-base leading-none">{card.suit}</span>
      </span>
      <span className="absolute inset-0 flex items-center justify-center text-3xl sm:text-5xl pt-3" aria-hidden="true">
        {card.suit}
      </span>
    </div>
  );
}
