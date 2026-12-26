import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Défi Blackjack du Jour : Comment Faire un Bon Score",
  description:
    "Dix mains et 1 000 jetons : combien miser au défi blackjack du jour ? Les chances d'atteindre 1 500 ou 2 000 jetons selon la mise, calculées par simulation.",
  alternates: { canonical: "/blog/defi-blackjack-strategie" },
};

const faq = [
  { question: "Le sabot est-il vraiment le même pour tout le monde ?", answer: "Oui. L'ordre des cartes dépend uniquement de la date. Vos décisions changent ensuite les cartes que vous et le croupier recevez." },
  { question: "Peut-on recommencer le défi ?", answer: "Vous pouvez rejouer pour vous entraîner, mais seul votre premier résultat du jour est retenu." },
  { question: "Quand le défi change-t-il ?", answer: "Chaque jour à minuit, heure de Paris." },
];

export default function DefiPage() {
  return (
    <ArticlePage
      crumb="Défi du jour"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="Défi blackjack du jour : comment faire un bon score"
      answer={<p>Jouez chaque main selon le tableau, puis choisissez vos mises selon votre objectif. De petites mises finissent près de 1 000 jetons. Pour viser 2 000, il faut miser gros et accepter de tout perdre une fois sur six.</p>}
      tool={<GameCta title="Le défi d'aujourd'hui vous attend" text="Dix mains, 1 000 jetons, le même sabot pour tous les joueurs." href="/#jouer" label="Relever le défi" />}
      faq={faq}
      related={[
        { href: "/strategie-blackjack", label: "Tableau de stratégie" },
        { href: "/entrainement-blackjack", label: "S'entraîner avant le défi" },
        { href: "/blackjack-entre-amis", label: "Défier ses amis" },
        { href: "/blog/martingale-blackjack", label: "La martingale en chiffres" },
      ]}
    >
      <Section title="Les règles du défi">
        <List
          items={[
            "Dix mains avec les règles françaises et 1 000 jetons au départ.",
            "Un seul emplacement, sans paris annexes, pour que les scores soient comparables.",
            "Votre score est le nombre de jetons après la dixième main.",
            "Terminer le défi plusieurs jours de suite allonge votre série.",
          ]}
        />
      </Section>
      <Section title="Combien miser ?">
        <p>Nous avons simulé 60 000 défis par niveau de mise, avec des sabots tirés au hasard et une stratégie parfaite.</p>
        <DataTable
          head={["Mise par main", "Finir au-dessus de 1 000", "Atteindre 1 500", "Atteindre 2 000", "Tout perdre"]}
          rows={[
            ["25", "45 %", "0 %", "0 %", "0 %"],
            ["100", "45 %", "9 %", "0,3 %", "0,4 %"],
            ["200", "45 %", "26 %", "10 %", "16 %"],
            ["300", "43 %", "31 %", "18 %", "32 %"],
          ]}
        />
        <p>La mise ne change presque pas vos chances de finir gagnant. Elle change l&apos;ampleur du résultat. Une mise de 100 à 200 jetons est un bon compromis pour battre des amis sans tout jouer sur une main.</p>
      </Section>
      <Section title="Trois conseils">
        <List
          ordered
          items={[
            <>Gardez de quoi doubler ou séparer. Avec 150 jetons restants, miser 150 vous prive de ces coups.</>,
            <>Refusez l&apos;<Link href="/assurance-blackjack" className="text-primary underline">assurance</Link> : elle coûte 7,4 % de la mise en moyenne.</>,
            <>À la dernière main, comparez votre total au score à battre. Si vous êtes derrière, c&apos;est le moment de miser plus. Si vous êtes devant, misez peu.</>,
          ]}
        />
      </Section>
    </ArticlePage>
  );
}
