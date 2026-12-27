import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Blackjack en Ligne au Québec : Loto-Québec et Jeu Gratuit",
  description:
    "Blackjack en ligne au Québec : le site de Loto-Québec, l'âge minimum, les limites de dépôt et la façon de jouer gratuitement sans compte.",
  alternates: { canonical: "/blackjack-quebec" },
};

const faq = [
  { question: "Quel est le site légal de blackjack en ligne au Québec ?", answer: "Celui de Loto-Québec, la société d'État qui exploite les jeux de casino en ligne dans la province. Il faut avoir 18 ans et résider au Québec." },
  { question: "Peut-on jouer gratuitement au blackjack de Loto-Québec ?", answer: "Nous n'avons pas trouvé de version d'essai sans compte : le bouton de jeu mène à la page de connexion. Notre table gratuite fonctionne sans inscription." },
  { question: "Quel est l'âge minimum ?", answer: "18 ans, en ligne comme dans les casinos de Loto-Québec." },
];

export default function BlackjackQuebecPage() {
  return (
    <ArticlePage
      crumb="Blackjack Québec"
      title="Blackjack en ligne au Québec : où et comment jouer"
      answer={<p>Au Québec, le casino en ligne officiel est celui de Loto-Québec. Il propose plusieurs jeux de blackjack aux résidents de 18 ans et plus. Pour jouer gratuitement et sans compte, utilisez plutôt une table comme la nôtre.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-gratuit", label: "Blackjack gratuit sans compte" },
        { href: "/blackjack-americain", label: "Tableau pour les règles américaines" },
        { href: "/blackjack-en-ligne", label: "La situation dans les autres pays" },
        { href: "/jeu-responsable", label: "Jeu responsable" },
      ]}
      sources={[
        { href: "https://www.espacejeux.com/fr/casino/jeux", label: "Loto-Québec, jeux de casino en ligne" },
        { href: "https://assets.contentstack.io/v3/assets/blt354b04cd0e98bedf/blt3c9ca6a62b74d6d6/677eb40c704a105814413ae0/les-actions-en-commercialisation-responsable-de-loto-quebec.pdf", label: "Loto-Québec, actions en commercialisation responsable (PDF)" },
      ]}
    >
      <Section title="L'essentiel">
        <DataTable
          head={["Point", "Ce qu'il faut savoir"]}
          rows={[
            ["Exploitant", "Loto-Québec, société d'État"],
            ["Conditions", "18 ans et plus, résidence au Québec"],
            ["Limite de dépôt", "Hebdomadaire, obligatoire dès l'inscription"],
            ["Outils de contrôle", "Limites de temps et de pertes, pauses de 1 à 89 jours, autoexclusion"],
          ]}
        />
      </Section>
      <Section title="Les blackjacks proposés">
        <p>Le 26 décembre 2026, le catalogue de Loto-Québec affichait entre autres ces jeux :</p>
        <DataTable
          head={["Jeu", "Mises affichées"]}
          rows={[
            ["Blackjack", "1 $ à 1 000 $"],
            ["Back Blackjack", "0,10 $ à 5 000 $"],
            ["Blackjack Jackpot Pairs", "1 $ à 2 500 $"],
            ["Cash Eruption Blackjack", "0,50 $ à 2 500 $"],
          ]}
        />
        <p>Les noms différents cachent souvent des paris annexes ou un jackpot. Lisez les règles de chaque jeu et cherchez d&apos;abord le paiement du blackjack : 3 pour 2 vaut mieux que 6 pour 5.</p>
      </Section>
      <GameCta title="Essayez avant de miser" text="Choisissez les règles américaines sur notre table gratuite : carte cachée et abandon compris." />
      <Section title="Quel tableau de stratégie utiliser ?">
        <List
          items={[
            <>Le croupier a une carte cachée et tire sur 17 souple : <Link href="/blackjack-americain" className="text-primary underline">tableau américain</Link>.</>,
            <>Il n&apos;a pas de carte cachée : <Link href="/blackjack-europeen" className="text-primary underline">tableau européen</Link>.</>,
          ]}
        />
        <p>Les règles du jeu, affichées avant la première mise, indiquent ces deux points.</p>
      </Section>
    </ArticlePage>
  );
}
