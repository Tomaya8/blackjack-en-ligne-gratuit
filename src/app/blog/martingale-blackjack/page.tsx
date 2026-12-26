import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Martingale au Blackjack : le Test sur 60 000 Séances",
  description:
    "La martingale marche-t-elle au blackjack ? Nous avons simulé 60 000 séances de 100 mains : gains, pertes et risque de tout perdre, comparés à une mise fixe.",
  alternates: { canonical: "/blog/martingale-blackjack" },
};

const faq = [
  { question: "La martingale est-elle interdite au casino ?", answer: "Non, chacun mise comme il veut entre le minimum et le maximum de la table. C'est justement ce maximum qui finit par bloquer la martingale." },
  { question: "La martingale peut-elle être gagnante sur la durée ?", answer: "Non. Chaque main garde le même désavantage, environ 0,5 % en jouant bien. Changer la taille des mises ne change pas ce pourcentage." },
  { question: "Qu'est-ce que le paroli ?", answer: "L'inverse de la martingale : on double après un gain, souvent trois fois de suite, puis on revient à la mise de départ. Les pertes sont plus lentes, mais le jeu reste perdant en moyenne." },
];

export default function MartingalePage() {
  return (
    <ArticlePage
      crumb="Martingale"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="La martingale au blackjack : ce que donne le test"
      answer={<p>La martingale fait gagner un peu plus souvent, mais perdre beaucoup plus. Dans notre simulation, une séance sur trois finit avec au moins la moitié du capital perdue. Avec une mise fixe, cela n&apos;arrive pas en 100 mains.</p>}
      faq={faq}
      related={[
        { href: "/blog/gestion-bankroll-blackjack", label: "Gérer son budget de jeu" },
        { href: "/blog/comment-gagner-au-blackjack", label: "Peut-on gagner au blackjack ?" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie" },
        { href: "/blog/variance-blackjack", label: "Comprendre la variance" },
      ]}
    >
      <Section title="Le principe">
        <p>Vous misez 5 €. Si vous perdez, vous misez 10 €, puis 20 €, puis 40 €. Au premier gain, vous récupérez tout, plus 5 €, et vous repartez à 5 €. Sur le papier, il suffit d&apos;attendre un gain.</p>
        <p>Le problème est la vitesse. Après six pertes de suite, vous avez déjà perdu 315 € et la mise suivante est de 320 €.</p>
      </Section>
      <Section title="Notre simulation">
        <p>
          Chaque séance compte 100 mains, avec 500 € au départ, une mise de base de 5 € et un maximum de 500 €. Le joueur suit toujours le tableau de stratégie,
          avec les règles françaises. Quand la mise suivante dépasse ce qui reste, il revient à 5 €. Nous avons joué 60 000 séances par méthode, avec le moteur de notre table gratuite.
        </p>
        <DataTable
          head={["Résultat", "Mise fixe", "Martingale", "Paroli"]}
          rows={[
            ["Séances gagnantes", "47 %", "52 %", "47 %"],
            ["Moitié du capital perdue ou plus", "0 %", "33 %", "0,7 %"],
            ["Une séance sur vingt perd au moins", "95 €", "500 €", "178 €"],
            ["Total misé en moyenne", "558 €", "1 710 €", "932 €"],
            ["Perte moyenne par séance", "Environ 3 €", "Environ 7 €", "Environ 4 €"],
          ]}
        />
        <p>La martingale ne perd pas plus en pourcentage. Elle fait miser trois fois plus d&apos;argent, donc perdre davantage, et concentre les pertes sur quelques séances très mauvaises.</p>
      </Section>
      <GameCta title="Faites l'expérience avec des jetons fictifs" text="Doublez après chaque perte pendant 100 mains et suivez votre courbe dans les statistiques." />
      <Section title="Une longue série de pertes est banale">
        <p>On sous-estime presque toujours ce risque. Voici la probabilité de voir au moins une série de pertes consécutives en 100 mains.</p>
        <DataTable
          head={["Pertes de suite", "Probabilité en 100 mains", "Mise suivante en partant de 5 €"]}
          rows={[
            ["5", "85 %", "160 €"],
            ["6", "60 %", "320 €"],
            ["7", "37 %", "640 €"],
            ["8", "21 %", "1 280 €"],
          ]}
        />
      </Section>
      <Section title="Pourquoi le blackjack complique encore la méthode">
        <List
          items={[
            "Doubler ou séparer oblige à ajouter une mise. Au milieu d'une série, cela peut représenter plusieurs centaines d'euros.",
            "Refuser ces doubles pour économiser revient à renoncer aux meilleures situations du jeu.",
            "Les tables ont un maximum. Dans les casinos français, il va de 50 à 200 fois le minimum : six ou sept pertes suffisent souvent à l'atteindre.",
          ]}
        />
      </Section>
      <Section title="Ce qui marche mieux">
        <p>
          Gardez une mise fixe, petite par rapport à votre budget, et suivez le <Link href="/strategie-blackjack" className="text-primary underline">tableau de stratégie</Link>. Vous jouerez plus longtemps pour la même somme. Et si vous doublez vos mises pour vous refaire, arrêtez la séance : la page <Link href="/jeu-responsable" className="text-primary underline">jeu responsable</Link>{" "}indique où trouver de l&apos;aide.
        </p>
      </Section>
    </ArticlePage>
  );
}
