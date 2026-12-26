import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";
import { handEvs } from "@/lib/ev";

export const metadata: Metadata = {
  title: "Split au Blackjack : Quand Séparer Chaque Paire (Tableau)",
  description:
    "Quand faire un split au blackjack ? Le tableau pour chaque paire, des 2 aux As, les exceptions des règles françaises et ce que rapporte la séparation.",
  alternates: { canonical: "/blog/quand-separer-paires-blackjack" },
};

const faq = [
  { question: "Que veut dire split au blackjack ?", answer: "Split signifie séparer. Vous partagez une paire en deux mains, avec une seconde mise égale à la première, et chaque main reçoit une nouvelle carte." },
  { question: "Peut-on séparer un roi et une dame ?", answer: "Souvent oui, car les deux valent 10. Mais un casino français peut exiger deux cartes identiques. Dans tous les cas, ne le faites pas : 20 est une excellente main." },
  { question: "Combien de fois peut-on séparer ?", answer: "Le règlement français autorise à séparer de nouveau. Sur notre table, vous pouvez aller jusqu'à quatre mains par emplacement." },
  { question: "Un As et un 10 après un split font-ils un blackjack ?", answer: "Non. Cela compte comme 21, payé 1 pour 1." },
];

const FR = { hitSoft17: false, peek: false, surrender: false };
const EXAMPLES = [
  { label: "As-As contre 6", pair: 11, up: 6 },
  { label: "8-8 contre 6", pair: 8, up: 6 },
  { label: "8-8 contre 9", pair: 8, up: 9 },
  { label: "8-8 contre 10", pair: 8, up: 10 },
  { label: "9-9 contre 9", pair: 9, up: 9 },
  { label: "10-10 contre 6", pair: 10, up: 6 },
];

export default function QuandSeparerPage() {
  const signed = (value: number) => (100 * value).toLocaleString("fr-FR", { maximumFractionDigits: 0, signDisplay: "exceptZero" });
  const rows = EXAMPLES.map(({ label, pair, up }) => {
    const evs = handEvs({ total: pair === 11 ? 12 : 2 * pair, soft: pair === 11, pair }, up, FR);
    const ev = (move: string) => evs.find((item) => item.move === move)!.ev;
    return [label, signed(ev("Sp")), signed(ev("T")), signed(ev("R"))];
  });
  return (
    <ArticlePage
      crumb="Quand séparer"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="Split au blackjack : quand séparer chaque paire"
      answer={<p>Séparez les As et les 8 dans presque tous les cas. Ne séparez jamais les 10 ni les 5. Pour les autres paires, tout dépend de la carte du croupier.</p>}
      faq={faq}
      related={[
        { href: "/entrainement-blackjack", label: "S'entraîner sur les paires" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie complet" },
        { href: "/blog/quand-doubler-blackjack", label: "Quand doubler" },
        { href: "/blog/mains-difficiles-blackjack", label: "Les mains de 12 à 16" },
      ]}
    >
      <Section title="Le tableau des paires">
        <DataTable
          head={["Votre paire", "Séparez si le croupier montre", "Sinon"]}
          rows={[
            ["As-As", "2 à 10", "Tirez contre un As"],
            ["10-10", "Jamais", "Restez"],
            ["9-9", "2 à 6, 8 et 9", "Restez contre 7, 10 et As"],
            ["8-8", "2 à 9", "Tirez contre 10 et As"],
            ["7-7", "2 à 7", "Tirez"],
            ["6-6", "2 à 6", "Tirez"],
            ["5-5", "Jamais", "Doublez contre 2 à 9, tirez contre 10 et As"],
            ["4-4", "5 et 6", "Tirez"],
            ["2-2, 3-3", "2 à 7", "Tirez"],
          ]}
        />
        <p>
          Ce tableau vaut pour un casino français, sans carte cachée. Si le croupier en a une et la vérifie, séparez aussi les As contre un As et les 8 contre 10 et As : voir le <Link href="/blackjack-americain" className="text-primary underline">tableau américain</Link>.
        </p>
      </Section>
      <GameCta title="Uniquement des paires, 20 questions" text="L'entraînement peut se limiter aux paires. La correction s'affiche après chaque réponse." href="/entrainement-blackjack" label="M'entraîner" />
      <Section title="Combien rapporte un split">
        <DataTable caption="Résultat moyen en jetons pour 100 misés au départ, règles françaises" head={["Situation", "Séparer", "Tirer", "Rester"]} rows={rows} />
        <p>Contre 6, séparer les 8 transforme une main perdante en main gagnante. Contre 10, c&apos;est l&apos;inverse en France : le croupier peut encore découvrir un As, et vous perdriez les deux mises.</p>
      </Section>
      <Section title="Pourquoi ne jamais séparer les 10">
        <p>Un total de 20 gagne ou fait match nul la plupart du temps. En le séparant contre un 6, vous restez gagnant en moyenne, mais vous gagnez moins et vous risquez deux fois plus.</p>
      </Section>
      <Section title="Ce qui se passe après la séparation">
        <List
          items={[
            "Vous jouez les deux mains l'une après l'autre, comme des mains normales.",
            "Les As séparés ne reçoivent qu'une carte chacun.",
            "Vous pouvez en général doubler après une séparation : vérifiez la règle de la table.",
            "Gardez toujours de quoi miser une seconde fois, sinon vous ne pourrez pas séparer.",
          ]}
        />
      </Section>
    </ArticlePage>
  );
}
