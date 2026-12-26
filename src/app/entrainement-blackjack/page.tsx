import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { List, Section } from "@/components/ArticlePage";
import StrategyTrainer from "@/components/StrategyTrainer";

export const metadata: Metadata = {
  title: "S'entraîner au Blackjack : Simulateur Gratuit",
  description:
    "Simulateur de blackjack gratuit pour apprendre la stratégie de base : une main, une décision, la correction immédiate. Sans inscription.",
  alternates: { canonical: "/entrainement-blackjack" },
};

const faq = [
  { question: "Combien de temps faut-il pour apprendre la stratégie de base ?", answer: "Commencez par les mains dures, puis les mains souples, puis les paires. Visez 19 bonnes réponses sur 20 dans une catégorie avant de passer à la suivante." },
  { question: "Le simulateur est-il gratuit ?", answer: "Oui. Il fonctionne dans le navigateur, sans compte, sans téléchargement et sans argent réel." },
  { question: "Quelles règles choisir ?", answer: "Pour un casino français, prenez les règles françaises : six jeux, pas de carte cachée, le croupier reste sur 17. Les règles américaines conviennent à la plupart des tables de Las Vegas où le croupier tire sur 17 souple." },
];

export default function EntrainementPage() {
  return (
    <ArticlePage
      crumb="S'entraîner"
      title="S'entraîner au blackjack gratuitement"
      answer={<p>Une main s&apos;affiche, vous choisissez, et le simulateur vous corrige aussitôt avec le résultat moyen de chaque option. Une série compte 20 mains.</p>}
      tool={<StrategyTrainer />}
      faq={faq}
      related={[
        { href: "/strategie-blackjack", label: "Tableau blackjack complet et PDF" },
        { href: "/blackjack-gratuit", label: "Jouer une partie gratuite" },
        { href: "/calculateur-blackjack", label: "Calculateur de probabilités" },
        { href: "/blog/erreurs-frequentes-blackjack", label: "Les 10 erreurs fréquentes" },
      ]}
    >
      <Section title="Une méthode en quatre étapes">
        <List
          ordered
          items={[
            <><strong className="text-text">Mains dures de 12 à 16.</strong> Restez si le croupier montre 2 à 6, tirez à partir de 7. Seule exception : tirez avec 12 contre 2 ou 3.</>,
            <><strong className="text-text">Doubles de 9, 10 et 11.</strong> Ce sont les mains où vous gagnez le plus. Avec 11 contre 6, doubler rapporte en moyenne 67 jetons pour 100 misés, contre 33 en tirant simplement.</>,
            <><strong className="text-text">Mains souples.</strong> Avec un As, vous ne pouvez pas sauter en tirant une carte. On double donc plus souvent contre 4, 5 et 6.</>,
            <><strong className="text-text">Paires.</strong> Retenez d&apos;abord les règles fixes : jamais les 10 ni les 5. Séparez les As et les 8, sauf contre les cartes les plus fortes du croupier en règles françaises.</>,
          ]}
        />
      </Section>
      <Section title="Comment lire la correction">
        <p>
          Après chaque réponse, vous voyez ce que rapporte ou coûte chaque décision en moyenne. Un écart de 1 ou 2
          jetons est presque sans conséquence. Un écart de 20 jetons ou plus est une erreur à corriger en priorité.
        </p>
        <p>
          Ces moyennes sont calculées en supposant que chaque carte garde la même probabilité de sortir. Avec un vrai
          sabot de six jeux, elles changent à peine. Pour tester une main précise, utilisez le{" "}
          <Link href="/calculateur-blackjack" className="text-primary underline">calculateur de blackjack</Link>.
        </p>
      </Section>
    </ArticlePage>
  );
}
