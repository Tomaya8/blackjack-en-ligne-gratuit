import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";
import { handEvs } from "@/lib/ev";

export const metadata: Metadata = {
  title: "12, 13, 14, 15 ou 16 au Blackjack : Tirer ou Rester ?",
  description:
    "Que faire avec 16 au blackjack ? Et avec 12 ou 15 ? La bonne décision pour chaque main difficile, avec ce que coûte chaque choix selon la carte du croupier.",
  alternates: { canonical: "/blog/mains-difficiles-blackjack" },
};

const faq = [
  { question: "Que faire avec 16 contre 10 ?", answer: "En règles françaises, tirez, mais la différence est minuscule : 57,5 jetons perdus en moyenne pour 100 misés, contre 57,6 en restant. Si l'abandon est proposé, il coûte 50 et devient le meilleur choix." },
  { question: "Que faire avec 12 contre 2 ou 3 ?", answer: "Tirez. Quatre rangs sur treize seulement vous font sauter, et le croupier ne saute pas assez souvent avec un 2 ou un 3 pour que vous puissiez attendre." },
  { question: "Faut-il tirer avec 17 ?", answer: "Jamais avec un 17 sans As compté 11. Avec As et 6, en revanche, on ne reste jamais : on tire ou on double." },
];

const FR = { hitSoft17: false, peek: false, surrender: false };
const UPS = [2, 4, 6, 7, 9, 10, 11];

export default function MainsDifficilesPage() {
  const cost = (total: number, up: number) => {
    const evs = handEvs({ total, soft: false }, up, FR);
    const hit = evs.find((e) => e.move === "T")!.ev;
    const stand = evs.find((e) => e.move === "R")!.ev;
    const show = (ev: number) => `−${Math.abs(100 * ev).toLocaleString("fr-FR", { maximumFractionDigits: 0 })}`;
    return { hit: show(hit), stand: show(stand), best: hit > stand ? "Tirer" : "Rester" };
  };
  const table = (total: number) => UPS.map((up) => {
    const { hit, stand, best } = cost(total, up);
    return [up === 11 ? "As" : String(up), hit, stand, best];
  });
  return (
    <ArticlePage
      crumb="Mains de 12 à 16"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="Mains de 12 à 16 : tirer ou rester ?"
      answer={<p>Restez si le croupier montre 2 à 6, tirez s&apos;il montre 7 ou plus. Une exception : avec 12, tirez aussi contre 2 et 3. Ces mains perdent en moyenne quoi que vous fassiez ; le but est de perdre moins.</p>}
      faq={faq}
      related={[
        { href: "/entrainement-blackjack", label: "S'entraîner sur les mains dures" },
        { href: "/calculateur-blackjack", label: "Calculer n'importe quelle main" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie complet" },
        { href: "/blog/quand-separer-paires-blackjack", label: "Quand séparer les paires" },
      ]}
    >
      <Section title="Pourquoi la carte du croupier décide">
        <p>
          Avec un 4, un 5 ou un 6 visible, le croupier saute environ quatre fois sur dix. Laissez-le prendre le risque. Avec un 7 ou plus, il arrive le plus souvent à 17 ou au-delà :
          votre 14 ne gagnera que s&apos;il saute, et cela n&apos;arrive plus qu&apos;une fois sur quatre au mieux.
        </p>
      </Section>
      <Section title="Avec 16, la pire main">
        <DataTable caption="Résultat moyen en jetons pour 100 misés, règles françaises" head={["Croupier", "Tirer", "Rester", "Meilleur choix"]} rows={table(16)} />
        <p>Contre 7, tirer économise 6 jetons sur 100, alors que beaucoup de joueurs restent par peur de sauter. Contre 10, les deux choix se valent presque.</p>
      </Section>
      <GameCta title="Entraînez-vous sur ces mains" text="Une série de 20 questions, uniquement des mains dures, avec la correction après chaque réponse." href="/entrainement-blackjack" label="Commencer la série" />
      <Section title="Avec 12, plus souple qu'on ne le croit">
        <DataTable caption="Résultat moyen en jetons pour 100 misés, règles françaises" head={["Croupier", "Tirer", "Rester", "Meilleur choix"]} rows={table(12)} />
        <p>Neuf cartes sur treize ne vous font pas sauter. Contre 4, l&apos;écart entre tirer et rester est très faible. Contre 7 et plus, rester est une grosse erreur.</p>
      </Section>
      <Section title="Avec 13, 14 et 15">
        <p>La règle est la même pour les trois : restez contre 2 à 6, tirez contre 7 à As. Voici ce que coûte l&apos;erreur la plus fréquente, rester contre un 7.</p>
        <DataTable
          head={["Votre main", "Tirer contre 7", "Rester contre 7"]}
          rows={[13, 14, 15].map((total) => [String(total), cost(total, 7).hit, cost(total, 7).stand])}
        />
      </Section>
      <Section title="Trois cas particuliers">
        <List
          items={[
            <><strong className="text-text">Une paire de 8.</strong> C&apos;est un 16, mais séparez-la dans la plupart des cas. Voir <Link href="/blog/quand-separer-paires-blackjack" className="text-primary underline">quand séparer</Link>.</>,
            <><strong className="text-text">Un As dans la main.</strong> As et 5 font 16 souple : vous ne pouvez pas sauter en tirant une carte, donc tirez toujours ou doublez contre 4, 5 et 6.</>,
            <><strong className="text-text">L&apos;abandon.</strong> Si la table le propose, abandonnez au moins 16 contre 9, 10 et As, et 15 contre 10. Vous ne perdez que la moitié de la mise.</>,
          ]}
        />
      </Section>
    </ArticlePage>
  );
}
