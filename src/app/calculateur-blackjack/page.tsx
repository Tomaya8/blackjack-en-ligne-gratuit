import type { Metadata } from "next";
import ArticlePage, { DataTable, Section } from "@/components/ArticlePage";
import ProbabilityCalculator from "@/components/ProbabilityCalculator";
import { dealerOutcomes } from "@/lib/ev";

export const metadata: Metadata = {
  title: "Calculateur de Blackjack : Probabilités de Chaque Main",
  description:
    "Calculez vos chances au blackjack : risque de sauter, probabilité que le croupier saute et gain moyen si vous tirez, restez, doublez ou séparez.",
  alternates: { canonical: "/calculateur-blackjack" },
};

const UPS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const pct = (value: number) => `${(100 * value).toLocaleString("fr-FR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })} %`;

const faq = [
  { question: "Quelle est la probabilité de sauter avec 16 ?", answer: "61,5 %. Huit rangs sur treize vous font dépasser 21 : 6, 7, 8, 9, 10, valet, dame et roi." },
  { question: "Contre quelle carte le croupier saute-t-il le plus souvent ?", answer: "Contre un 6, dans environ 42 % des cas quand il reste sur 17. Avec un As, il ne saute que dans environ 12 % des cas en règles françaises." },
  { question: "Le calculateur tient-il compte des cartes déjà sorties ?", answer: "Non. Il suppose que chaque carte garde la même probabilité, ce qui donne une très bonne approximation pour un sabot de six ou huit jeux." },
];

export default function CalculateurPage() {
  const rows = UPS.map((up) => {
    const o = dealerOutcomes(up, { hitSoft17: false, peek: false, surrender: false });
    return [up === 11 ? "As" : up === 10 ? "10 ou figure" : String(up), pct(o.bust), pct(o[17]), pct(o[18]), pct(o[19]), pct(o[20]), pct(o[21] + o.bj)];
  });
  return (
    <ArticlePage
      crumb="Calculateur"
      title="Calculateur de blackjack : vos probabilités main par main"
      answer={<p>Choisissez votre main et la carte du croupier. Le calculateur donne la meilleure décision et ce que chaque option rapporte en moyenne.</p>}
      tool={<ProbabilityCalculator />}
      faq={faq}
      related={[
        { href: "/blog/probabilites-blackjack-guide", label: "Comprendre les probabilités" },
        { href: "/entrainement-blackjack", label: "S'entraîner à la stratégie" },
        { href: "/strategie-blackjack", label: "Tableau blackjack complet" },
        { href: "/blackjack-side-bets", label: "Probabilités des paris annexes" },
      ]}
    >
      <Section title="Résultats du croupier selon sa carte visible">
        <p>Règles françaises : pas de carte cachée, le croupier reste sur 17. La colonne 21 comprend les blackjacks.</p>
        <DataTable head={["Carte", "Saute", "17", "18", "19", "20", "21"]} rows={rows} />
      </Section>
      <Section title="Comment utiliser le gain moyen">
        <p>
          Un résultat de −57 avec 16 contre 10 signifie que vous perdez en moyenne 57 jetons sur 100 misés, même en
          jouant bien. La bonne décision n&apos;est donc pas toujours une décision gagnante : c&apos;est celle qui perd le moins.
        </p>
        <p>À l&apos;inverse, 11 contre 6 rapporte en moyenne 67 jetons pour 100 misés si vous doublez. Ces mains compensent les mauvaises.</p>
      </Section>
    </ArticlePage>
  );
}
