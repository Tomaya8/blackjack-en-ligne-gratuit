import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Valeur des Cartes au Blackjack : As, Figures et Points",
  description:
    "Valeur des cartes au black jack : l'As vaut 1 ou 11, le valet, la dame et le roi valent 10, les autres leur chiffre. Exemples de mains et combinaisons.",
  alternates: { canonical: "/valeur-cartes-blackjack" },
};

const faq = [
  { question: "Combien vaut l'As au blackjack ?", answer: "11 points, sauf si cela fait dépasser 21. Il vaut alors 1 point. Vous n'avez rien à annoncer : on retient automatiquement la valeur la plus favorable." },
  { question: "Combien vaut le roi au blackjack ?", answer: "10 points, comme le valet, la dame et le 10." },
  { question: "Combien valent deux As ?", answer: "12 points : un As compte 11, l'autre 1. Il est presque toujours conseillé de les séparer." },
  { question: "Combien de cartes y a-t-il au blackjack ?", answer: "Dans les casinos français, six jeux de 52 cartes, soit 312 cartes, sans joker." },
  { question: "La couleur des cartes compte-t-elle ?", answer: "Non, sauf pour certains paris annexes comme le 21+3 ou la paire parfaite." },
];

export default function ValeurCartesPage() {
  return (
    <ArticlePage
      crumb="Valeur des cartes"
      parent={{ label: "Règles du blackjack", href: "/regles-blackjack" }}
      title="Valeur des cartes au blackjack"
      answer={<p>L&apos;As vaut 1 ou 11. Le valet, la dame et le roi valent 10. Les cartes de 2 à 10 valent leur chiffre.</p>}
      faq={faq}
      related={[
        { href: "/regles-blackjack", label: "Toutes les règles du blackjack" },
        { href: "/blackjack-gratuit", label: "Essayer dans une partie gratuite" },
        { href: "/strategie-blackjack", label: "Que faire avec chaque main" },
        { href: "/jeu-21-cartes", label: "Jouer au 21 entre amis" },
      ]}
    >
      <Section title="Le tableau des points">
        <DataTable
          head={["Carte", "Points", "Nombre dans un sabot de 6 jeux"]}
          rows={[
            ["As", "1 ou 11", "24"],
            ["Roi, dame, valet", "10", "72"],
            ["10", "10", "24"],
            ["2 à 9", "Leur chiffre", "24 de chaque"],
          ]}
        />
        <p>Près d&apos;une carte sur trois vaut donc 10. C&apos;est la raison pour laquelle un total de 12 est déjà risqué : 4 rangs sur 13 vous font sauter.</p>
      </Section>
      <Section title="L'As : main souple ou main dure">
        <p>
          Une main est <strong className="text-text">souple</strong>{" "}quand l&apos;As y compte 11. As et 6 font 17 souple : si vous tirez un 9,
          l&apos;As passe à 1 et votre total devient 16, vous ne sautez pas. Une main est <strong className="text-text">dure</strong>{" "}quand elle n&apos;a pas d&apos;As, ou quand l&apos;As y compte 1.
        </p>
        <DataTable
          head={["Main", "Total", "Type"]}
          rows={[
            ["As + 6", "17", "Souple"],
            ["As + 6 + 10", "17", "Dure"],
            ["As + As + 9", "21", "Souple"],
            ["As + 5 + 9", "15", "Dure"],
            ["Roi + 7", "17", "Dure"],
          ]}
        />
      </Section>
      <Section title="La meilleure combinaison : le blackjack">
        <p>
          Un As et une carte valant 10 dès la distribution forment un blackjack. Il bat tout autre 21 et se paie 3 pour 2 :
          une mise de 10 € rapporte 15 €. Avec six jeux, vous en recevez un dans 4,75 % des mains, environ une main sur 21.
        </p>
        <List
          items={[
            "7 + 7 + 7 fait 21, mais ce n'est pas un blackjack : le gain est de 1 pour 1.",
            "Après une séparation d'As ou de cartes valant 10, un 21 en deux cartes n'est pas un blackjack non plus.",
            "Si le croupier a aussi un blackjack, la main est nulle et vous récupérez votre mise.",
          ]}
        />
        <p>Le détail du déroulement est dans les <Link href="/regles-blackjack" className="text-primary underline">règles du blackjack</Link>.</p>
      </Section>
    </ArticlePage>
  );
}
