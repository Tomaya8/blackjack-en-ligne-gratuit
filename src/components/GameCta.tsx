"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";

/** Renvoi vers le jeu, placé dans les articles. */
export default function GameCta({
  title = "Essayez sur la table gratuite",
  text = "Jetons fictifs, sans inscription. Le conseiller vous dit si chaque décision est la bonne.",
  href = "/blackjack-gratuit",
  label = "Jouer maintenant",
}: {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  const page = usePathname();
  return (
    <aside className="bg-felt-dark text-white rounded-xl p-5 sm:p-6 my-8 max-w-3xl flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex-1">
        <p className="font-bold text-lg mb-1">{title}</p>
        <p className="text-sm opacity-90">{text}</p>
      </div>
      <Link
        href={href}
        onClick={() => track("jeu_cta", { page })}
        className="bg-accent hover:bg-accent-light text-card-black font-bold px-5 py-3 rounded-lg text-center whitespace-nowrap transition-colors"
      >
        {label}
      </Link>
    </aside>
  );
}
