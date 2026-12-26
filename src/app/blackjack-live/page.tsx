import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Blackjack Live : Jouer avec un Croupier en Direct",
  description:
    "Blackjack live avec croupier en direct : fonctionnement, différences avec le blackjack virtuel, légalité en France et conseils avant de s'asseoir à une table.",
  alternates: { canonical: "/blackjack-live" },
};

const faq = [
  { question: "Le blackjack en direct est-il légal en France ?", answer: "Non, pas en argent réel. L'ANJ n'agrée aucun jeu de casino en ligne, avec ou sans croupier." },
  { question: "Peut-on jouer au blackjack live gratuitement ?", answer: "En général non, car chaque table mobilise un croupier. Pour jouer sans argent, utilisez une version virtuelle." },
  { question: "Peut-on compter les cartes au blackjack live ?", answer: "C'est possible en théorie puisque les cartes sont réelles, mais le sabot est souvent mélangé avant que le compte devienne utile." },
];

export default function BlackjackLivePage() {
  return (
    <ArticlePage
      crumb="Blackjack live"
      parent={{ label: "Blackjack en ligne", href: "/blackjack-en-ligne" }}
      title="Blackjack live : jouer avec un croupier en direct"
      answer={<p>Au blackjack live, un vrai croupier distribue de vraies cartes devant une caméra et vous jouez avec des boutons à l&apos;écran. Ces tables se jouent en argent réel et ne sont pas autorisées en France.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-gratuit", label: "Jouer gratuitement, sans croupier" },
        { href: "/blackjack-en-ligne", label: "Ce qui est légal, pays par pays" },
        { href: "/blackjack-side-bets", label: "Side bets : 21+3 et paire parfaite" },
        { href: "/croupier-blackjack", label: "Le métier de croupier" },
      ]}
      sources={[{ href: "https://anj.fr/", label: "Autorité nationale des jeux" }]}
    >
      <Section title="Comment se passe une main">
        <List
          ordered
          items={[
            "Vous placez votre mise avant la fin du compte à rebours.",
            "Le croupier distribue. Les cartes sont lues automatiquement et affichées à l'écran.",
            "Vous choisissez tirer, rester, doubler ou séparer dans le temps imparti.",
            "Le croupier joue sa main et les gains sont crédités.",
          ]}
        />
        <p>Si toutes les places sont prises, certaines tables permettent de miser derrière un autre joueur. Vous suivez alors ses décisions.</p>
      </Section>
      <Section title="Live, virtuel ou casino : les différences">
        <DataTable
          head={["", "Live", "Virtuel", "Casino"]}
          rows={[
            ["Cartes", "Réelles", "Tirage par logiciel", "Réelles"],
            ["Rythme", "Imposé", "Le vôtre", "Imposé"],
            ["Version gratuite", "En général non", "Oui", "Non"],
            ["Tableau de stratégie à côté de vous", "Oui", "Oui", "Demandez au casino"],
          ]}
        />
      </Section>
      <Section title="Avant de s'asseoir">
        <List
          items={[
            <>Vérifiez que l&apos;opérateur est autorisé dans votre pays : voir la situation en <Link href="/blackjack-belgique" className="text-primary underline">Belgique</Link> et en <Link href="/blackjack-suisse" className="text-primary underline">Suisse</Link>.</>,
            "Ouvrez les règles de la table : nombre de jeux, 17 souple, blackjack payé 3 pour 2.",
            <>Connaissez le tableau avant de jouer : le temps de décision est court. L&apos;<Link href="/entrainement-blackjack" className="text-primary underline">entraînement gratuit</Link> sert à cela.</>,
            "Laissez les paris annexes de côté : ils coûtent bien plus cher que la main principale.",
          ]}
        />
      </Section>
    </ArticlePage>
  );
}
