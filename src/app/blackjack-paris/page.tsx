import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Blackjack à Paris : Clubs, Mises Minimales et Entrée",
  description:
    "Où jouer au black jack à Paris : Club Pierre Charron, Imperial Club, Club Circus, Club Barrière. Adresses, horaires, mises minimales et conditions d'entrée.",
  alternates: { canonical: "/blackjack-paris" },
};

const out = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" className="text-primary underline">{label}</a>
);

const faq = [
  { question: "Y a-t-il un casino à Paris ?", answer: "Non. Paris a des clubs de jeux, qui proposent des jeux de table comme le blackjack et le poker, mais ni roulette ni machines à sous." },
  { question: "Quelle est la mise minimale au blackjack à Paris ?", answer: "Le Club Circus affiche 5 €, l'Imperial Club 10 €. Les minimums changent selon l'heure et la table : vérifiez avant de vous déplacer." },
  { question: "Faut-il payer l'entrée ?", answer: "Au Club Pierre Charron, l'entrée est gratuite. Pour les autres clubs, consultez leur site." },
];

export default function BlackjackParisPage() {
  return (
    <ArticlePage
      crumb="Blackjack à Paris"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="Blackjack à Paris : où jouer et à partir de combien"
      answer={<p>À Paris, le blackjack se joue dans les clubs de jeux, pas dans un casino. Les mises commencent à 5 € au Club Circus et à 10 € à l&apos;Imperial Club. Une pièce d&apos;identité est obligatoire.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-casino", label: "Première fois à une table" },
        { href: "/regles-blackjack", label: "Règles du blackjack en France" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie à imprimer" },
        { href: "/blackjack-france", label: "Le blackjack en ligne en France" },
        { href: "/punto-banco", label: "Règles du punto banco" },
      ]}
      sources={[
        { href: "https://www.clubpierrecharron.com/infos-pratiques", label: "Club Pierre Charron, informations pratiques" },
        { href: "https://imperialclubparis.com/", label: "Imperial Club Paris" },
        { href: "https://www.circuscasino.fr/fr/casinos/paris/", label: "Club Circus Paris" },
        { href: "https://lesclubsdejeuxparisiens.fr/2026/11/26/club-barriere-paris-une-offre-de-jeux-entre-accessibilite-et-positionnement-premium/", label: "Les clubs de jeux parisiens, article sur le Club Barrière (novembre 2026)" },
        { href: "https://kohenavocats.com/casino-paris-interdit-clubs-de-jeux-perennises-2026-entree-gains-litige/", label: "Cabinet Kohen Avocats, statut des clubs de jeux en 2026" },
      ]}
    >
      <Section title="Les clubs et leurs mises">
        <p>Informations relevées sur les sites indiqués en bas de page le 26 décembre 2026. Nous n&apos;avons aucun lien avec ces établissements.</p>
        <DataTable
          head={["Club", "Adresse", "Blackjack", "Horaires"]}
          rows={[
            [out("https://www.circuscasino.fr/fr/casinos/paris/", "Club Circus"), "37 bd Murat, 16e", "3 tables, de 5 à 500 €", "15 h à 6 h"],
            [out("https://imperialclubparis.com/", "Imperial Club"), "23 av. d'Ivry, 13e", "5 tables, de 10 à 5 000 €", "14 h à 6 h"],
            [out("https://www.clubpierrecharron.com/les-grands-jeux/blackjack", "Club Pierre Charron"), "62 rue Pierre Charron, 8e", "Tables avec jackpot progressif", "12 h à 6 h 30"],
            ["Club Barrière", "104 av. des Champs-Élysées, 8e", "6 tables, dont une à partir de 10 €", "À vérifier"],
          ]}
        />
        <p>D&apos;autres clubs existent dans la capitale. Cette liste ne reprend que ceux dont nous avons pu lire les conditions.</p>
      </Section>
      <Section title="Les conditions d'entrée">
        <List
          items={[
            "Il faut être majeur et ne pas être interdit de jeux.",
            "Une pièce d'identité en cours de validité est demandée. Le Club Pierre Charron refuse le permis de conduire ; le Club Circus l'accepte pour les Français.",
            "Une carte de membre peut remplacer la pièce d'identité lors des visites suivantes.",
            "Une tenue propre et soignée suffit au Club Circus, qui n'impose pas de code vestimentaire particulier.",
          ]}
        />
      </Section>
      <GameCta title="Échauffez-vous avant la soirée" text="Vingt mains sur notre table gratuite, avec les règles des casinos français, coûtent moins cher que vingt mains au club." />
      <Section title="Pourquoi pas de casino à Paris ?">
        <p>
          La loi réserve les casinos à certaines communes, et Paris n&apos;en fait pas partie. Des clubs de jeux y sont autorisés depuis 2018, d&apos;abord à titre d&apos;essai. Selon le cabinet Kohen Avocats, la loi de finances pour 2026 a rendu ce régime permanent.
        </p>
        <p>Vous n&apos;y trouverez donc ni roulette ni machines à sous. Pour ces jeux, le grand casino le plus connu près de Paris est celui d&apos;Enghien-les-Bains.</p>
      </Section>
      <Section title="Le jackpot vaut-il le coup ?">
        <p>
          Plusieurs clubs proposent un pari bonus à 5 € relié à un jackpot progressif. C&apos;est un pari annexe : il se règle à part et ne change rien à votre main. Comme les autres <Link href="/blackjack-side-bets" className="text-primary underline">side bets</Link>, prenez-le pour le frisson, avec un budget séparé.
        </p>
      </Section>
    </ArticlePage>
  );
}
