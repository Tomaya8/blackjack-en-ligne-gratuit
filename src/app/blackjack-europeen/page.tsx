import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import StrategyChart from "@/components/StrategyChart";

export const metadata: Metadata = {
  title: "Tableau Blackjack Européen : Stratégie et Règles (PDF)",
  description:
    "Tableau blackjack européen complet, sans carte cachée du croupier : quand tirer, rester, doubler ou séparer. PDF gratuit et différences avec l'américain.",
  alternates: { canonical: "/blackjack-europeen" },
};

const faq = [
  { question: "Quelle est la particularité du blackjack européen ?", answer: "Le croupier ne reçoit qu'une carte au départ. Il tire la seconde quand tous les joueurs ont joué. Si cette carte lui donne un blackjack, vous perdez aussi les mises ajoutées en doublant ou en séparant." },
  { question: "Le tableau américain est-il valable au blackjack européen ?", answer: "Presque. Quatre cases changent : 11 contre 10, 8-8 contre 10, 8-8 contre As et As-As contre As. Dans ces cas, tirez au lieu de doubler ou de séparer. La ligne d'abandon ne s'applique que si le casino le propose." },
  { question: "Avec combien de jeux se joue le blackjack européen ?", answer: "Avec six jeux dans les casinos français. Certaines versions en ligne nommées « European Blackjack » utilisent deux jeux." },
];

export default function BlackjackEuropeenPage() {
  return (
    <ArticlePage
      crumb="Blackjack européen"
      title="Tableau blackjack européen : la stratégie sans carte cachée"
      answer={<p>Au blackjack européen, le croupier n&apos;a pas de carte cachée. On double et on sépare donc un peu moins contre un 10 ou un As. Ce tableau en tient compte.</p>}
      tool={
        <div className="max-w-3xl mb-10">
          <StrategyChart rules="fr" />
          <div className="flex flex-wrap gap-3">
            <a href="/tableau-blackjack-francais.pdf" download className="bg-accent hover:bg-accent-dark text-card-black font-bold px-5 py-3 rounded-lg transition-colors">
              Télécharger le tableau BJ européen (PDF)
            </a>
            <Link href="/entrainement-blackjack" className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-lg transition-colors">
              S&apos;entraîner avec ce tableau
            </Link>
          </div>
        </div>
      }
      faq={faq}
      related={[
        { href: "/blackjack-americain", label: "Tableau blackjack américain" },
        { href: "/blackjack-variantes", label: "Toutes les variantes comparées" },
        { href: "/regles-blackjack", label: "Règles du blackjack en France" },
        { href: "/blackjack-gratuit", label: "Jouer avec les règles françaises" },
        { href: "/calculateur-blackjack", label: "Calculateur de probabilités" },
      ]}
      sources={[{ href: "https://bdoc.ofdt.fr/doc_num.php?explnum_id=12029", label: "Arrêté du 14 mai 2007, articles 55-4 et 55-5 (Journal officiel du 17 mai 2007)" }]}
    >
      <Section title="Les quatre cases qui changent">
        <DataTable
          head={["Votre main", "Croupier", "Européen", "Avec carte cachée"]}
          rows={[
            ["11", "10", "Tirer", "Doubler"],
            ["8-8", "10", "Tirer", "Séparer"],
            ["8-8", "As", "Tirer", "Séparer"],
            ["As-As", "As", "Tirer", "Séparer"],
          ]}
        />
        <p>
          La raison est toujours la même : le croupier peut encore découvrir un blackjack après votre décision. Avec 11 contre 10,
          doubler rapporte en moyenne 1,2 jeton pour 100 misés, et tirer 3,3 jetons.
        </p>
        <p>Pour comparer, le tableau « avec carte cachée » suppose ici que le croupier reste sur 17 souple.</p>
      </Section>
      <Section title="Les règles du blackjack européen">
        <List
          items={[
            "Le croupier reçoit une carte visible, puis la seconde quand tous les joueurs ont terminé.",
            "Dans les casinos français, il reste toujours sur 17, même souple.",
            "Le blackjack est payé 3 pour 2.",
            "En France, on peut doubler sur deux cartes quel que soit le total. Ailleurs, le double est parfois limité à 9, 10 et 11.",
            "Les paires peuvent être séparées. Les As ne reçoivent ensuite qu'une carte chacun.",
            "L'abandon n'existe que si le règlement du casino le prévoit.",
          ]}
        />
        <p>Si la table limite les doubles à 9, 10 et 11, remplacez les doubles sur mains souples par « tirer », sauf avec As-7 où il faut rester.</p>
      </Section>
      <Section title="Blackjack européen ou américain ?">
        <DataTable
          head={["Règle", "Européen (France)", "Américain (Las Vegas)"]}
          rows={[
            ["Seconde carte du croupier", "Après les joueurs", "Dès le départ, cachée"],
            ["17 souple du croupier", "Il reste", "Il tire le plus souvent"],
            ["Nombre de jeux", "6", "6 ou 8 le plus souvent"],
            ["Abandon", "Rare", "Selon la table"],
            ["Avantage du casino, bien joué", "Environ 0,5 %", "Environ 0,5 % si blackjack payé 3 pour 2"],
          ]}
        />
        <p>L&apos;écart entre les deux est faible. Le paiement du blackjack compte davantage : à 6 pour 5 au lieu de 3 pour 2, le casino gagne environ 1,4 point de plus.</p>
      </Section>
    </ArticlePage>
  );
}
