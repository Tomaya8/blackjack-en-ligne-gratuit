import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Variantes du Blackjack : Switch, Spanish 21, Free Bet…",
  description:
    "Les variantes du blackjack expliquées : européen, américain, Switch, Double Exposure, Spanish 21 et Free Bet. Ce qui change, et l'avantage du casino.",
  alternates: { canonical: "/blackjack-variantes" },
};

const faq = [
  { question: "Quelle variante est la plus favorable au joueur ?", answer: "Avec une stratégie adaptée, un blackjack classique payé 3 pour 2 et un Spanish 21 aux bonnes règles sont proches : autour de 0,4 à 0,5 % pour le casino. Sans stratégie adaptée, une variante inconnue coûte plus cher." },
  { question: "Pourquoi le 22 du croupier compte-t-il différemment ?", answer: "Dans le Free Bet et le Switch, un 22 du croupier rend la main nulle au lieu de vous faire gagner. C'est la contrepartie des avantages donnés au joueur." },
  { question: "Le tableau de stratégie classique fonctionne-t-il partout ?", answer: "Non. Il convient au blackjack européen et américain. Switch, Double Exposure, Spanish 21 et Free Bet demandent chacun leur propre tableau." },
];

export default function VariantesPage() {
  return (
    <ArticlePage
      crumb="Variantes"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="Les variantes du blackjack et ce qu'elles changent"
      answer={<p>Toutes les variantes donnent un avantage au joueur et le reprennent ailleurs. Avant d&apos;essayer, cherchez la contrepartie : blackjack payé 1 pour 1, égalités perdues ou 22 du croupier qui annule vos gains.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-europeen", label: "Tableau blackjack européen" },
        { href: "/blackjack-americain", label: "Tableau blackjack américain" },
        { href: "/blackjack-multi-mains", label: "Blackjack multi-mains" },
        { href: "/blackjack-side-bets", label: "Les paris annexes" },
      ]}
      sources={[
        { href: "https://wizardofodds.com/games/double-exposure/", label: "Wizard of Odds (en anglais), Double Exposure" },
        { href: "https://wizardofodds.com/games/spanish-21/", label: "Wizard of Odds (en anglais), Spanish 21" },
        { href: "https://wizardofodds.com/games/free-bet-blackjack/", label: "Wizard of Odds (en anglais), Free Bet Blackjack" },
      ]}
    >
      <Section title="Le tableau comparatif">
        <DataTable
          head={["Variante", "Ce que vous gagnez", "Ce que vous perdez", "Avantage du casino"]}
          rows={[
            ["Européen (France)", "Blackjack payé 3 pour 2, croupier qui reste sur 17", "Pas de carte cachée : doubles risqués contre 10 et As", "Environ 0,5 %"],
            ["Américain", "Le croupier vérifie s'il a un blackjack", "Il tire souvent sur 17 souple", "Environ 0,5 % à 3 pour 2"],
            ["Double Exposure", "Les deux cartes du croupier sont visibles", "Égalités perdues, blackjack payé 1 pour 1", "0,3 à 1,5 % selon les règles"],
            ["Spanish 21", "Bonus et doubles plus libres", "Les quatre 10 sont retirés de chaque jeu", "0,4 à 0,8 %"],
            ["Free Bet", "Doubles et séparations offerts", "22 du croupier : main nulle", "1,04 %"],
          ]}
        />
        <p>Pour les trois dernières lignes, les pourcentages viennent du site Wizard of Odds et supposent une stratégie adaptée à la variante.</p>
      </Section>
      <Section title="Double Exposure">
        <p>Le croupier montre ses deux cartes. Cela semble imbattable : vous savez toujours s&apos;il a 20. Mais vous perdez les égalités, sauf avec un blackjack, et le vôtre n&apos;est payé que 1 pour 1. On tire donc beaucoup plus souvent : avec 18 contre 19 affiché, rester est une perte certaine.</p>
      </Section>
      <Section title="Spanish 21">
        <p>On joue avec des jeux de 48 cartes, sans les 10 mais avec les figures. Il y a moins de blackjacks et le croupier saute moins. En échange, un 21 en cinq cartes est payé 3 pour 2, en six cartes 2 pour 1, et certaines combinaisons comme 6-7-8 rapportent un bonus.</p>
      </Section>
      <Section title="Free Bet et Switch">
        <p>Ces deux jeux viennent du même inventeur, Geoff Hall. Dans le Free Bet, le casino paie vos doubles sur 9, 10 et 11 et vos séparations, sauf pour les 10. Dans le Switch, vous jouez deux mains et pouvez échanger leurs secondes cartes.</p>
        <p>La contrepartie est la même : si le croupier finit à 22, les mains encore en jeu sont nulles.</p>
      </Section>
      <GameCta title="Comparez déjà deux variantes" text="Notre table propose les règles françaises et américaines : même jeu, quelques décisions différentes." />
      <Section title="Comment juger une variante en une minute">
        <List
          ordered
          items={[
            "Combien paie un blackjack ? 3 pour 2 est la référence.",
            "Que se passe-t-il en cas d'égalité ?",
            "Un 22 du croupier vous fait-il gagner ?",
            <>Avez-vous un tableau de stratégie pour ces règles ? Sinon, restez au jeu que vous connaissez avec le <Link href="/strategie-blackjack" className="text-primary underline">tableau classique</Link>.</>,
          ]}
        />
      </Section>
    </ArticlePage>
  );
}
