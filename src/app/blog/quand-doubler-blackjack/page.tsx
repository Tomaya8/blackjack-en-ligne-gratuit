import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import { handEvs } from "@/lib/ev";

export const metadata: Metadata = {
  title: "Quand Doubler au Blackjack ? Le Tableau avec 9, 10 et 11",
  description:
    "Quand doubler au black jack : avec 11 contre 2 à 9, avec 10 contre 2 à 9, avec 9 contre 3 à 6. Tableau complet, mains avec un As et gains calculés.",
  alternates: { canonical: "/blog/quand-doubler-blackjack" },
};

const faq = [
  { question: "Que veut dire doubler au blackjack ?", answer: "Vous ajoutez une mise égale à la première et vous recevez une seule carte. Votre main s'arrête ensuite, quel que soit le total." },
  { question: "Faut-il doubler 11 contre un As ?", answer: "Non si le croupier reste sur 17, comme en France : tirez. Oui si le croupier a une carte cachée et tire sur 17 souple, comme sur beaucoup de tables américaines." },
  { question: "Peut-on doubler après avoir tiré une carte ?", answer: "Non. On double sur ses deux premières cartes." },
  { question: "Peut-on doubler avec n'importe quelle main ?", answer: "Dans les casinos français, oui, sur deux cartes. Certaines tables d'autres pays n'acceptent le double que sur 9, 10 et 11." },
];

const FR = { hitSoft17: false, peek: false, surrender: false };
const EXAMPLES = [
  { label: "11 contre 6", hand: { total: 11, soft: false }, up: 6 },
  { label: "10 contre 9", hand: { total: 10, soft: false }, up: 9 },
  { label: "9 contre 6", hand: { total: 9, soft: false }, up: 6 },
  { label: "As-7 contre 6", hand: { total: 18, soft: true }, up: 6 },
  { label: "As-6 contre 5", hand: { total: 17, soft: true }, up: 5 },
  { label: "11 contre 10", hand: { total: 11, soft: false }, up: 10 },
];

export default function QuandDoublerPage() {
  const signed = (value: number) => (100 * value).toLocaleString("fr-FR", { maximumFractionDigits: 0, signDisplay: "exceptZero" });
  const rows = EXAMPLES.map(({ label, hand, up }) => {
    const evs = handEvs(hand, up, FR);
    const ev = (move: string) => evs.find((item) => item.move === move)!.ev;
    return [label, signed(ev("D")), signed(ev("T")), signed(ev("R"))];
  });
  return (
    <ArticlePage
      crumb="Quand doubler"
      parent={{ label: "Blog", href: "/blog" }}
      title="Quand doubler au blackjack ?"
      answer={<p>Doublez avec 11 et 10 si le croupier montre 2 à 9, et avec 9 s&apos;il montre 3 à 6. Avec un As, doublez surtout contre 5 et 6.</p>}
      faq={faq}
      related={[
        { href: "/entrainement-blackjack", label: "S'entraîner à doubler" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie complet" },
        { href: "/blog/quand-separer-paires-blackjack", label: "Quand séparer les paires" },
        { href: "/calculateur-blackjack", label: "Calculer une main précise" },
      ]}
    >
      <Section title="Le tableau des doubles">
        <DataTable
          head={["Votre main", "Doublez si le croupier montre", "Sinon"]}
          rows={[
            ["11", "2 à 9", "Tirez"],
            ["10", "2 à 9", "Tirez"],
            ["9", "3 à 6", "Tirez"],
            ["As-7", "3 à 6", "Restez contre 2, 7, 8. Tirez contre 9, 10, As"],
            ["As-6", "3 à 6", "Tirez"],
            ["As-4, As-5", "4 à 6", "Tirez"],
            ["As-2, As-3", "5 ou 6", "Tirez"],
          ]}
        />
        <p>
          Ces règles valent pour un casino français, où le croupier n&apos;a pas de carte cachée. S&apos;il en a une, doublez aussi 11 contre 10.
          S&apos;il tire en plus sur 17 souple, doublez 11 contre toutes les cartes : c&apos;est le <Link href="/blackjack-americain" className="text-primary underline">tableau américain</Link>.
        </p>
      </Section>
      <Section title="Que veut dire doubler ?">
        <p>
          Vous misez 10 €. Vos deux premières cartes font 11. Vous ajoutez 10 € et vous recevez une carte, une seule. Si vous gagnez, vous touchez 20 € de gains au lieu de 10 €. Si vous perdez, vous perdez 20 €.
        </p>
      </Section>
      <Section title="Combien rapporte un double">
        <DataTable caption="Résultat moyen en jetons pour 100 misés au départ, règles françaises" head={["Situation", "Doubler", "Tirer", "Rester"]} rows={rows} />
        <p>
          Contre 6, doubler 11 rapporte deux fois plus que tirer. Contre 10, c&apos;est l&apos;inverse : le croupier peut encore découvrir un As, et vous perdriez deux mises.
        </p>
      </Section>
      <Section title="Quand ne pas doubler">
        <List
          items={[
            <><strong className="text-text">Avec 12 ou plus, sans As.</strong> Quatre rangs sur treize font déjà sauter un 12, et vous ne pouvez plus vous reprendre.</>,
            <><strong className="text-text">Avec 8 ou moins.</strong> Une seule carte suffit rarement. Tirez, vous pourrez continuer.</>,
            <><strong className="text-text">Avec As-8 ou As-9.</strong> Vous avez déjà 19 ou 20 : restez.</>,
            <><strong className="text-text">Pour se refaire.</strong> Le double dépend des cartes, jamais du résultat des mains précédentes.</>,
          ]}
        />
        <p>Une paire de 5 est un 10 : doublez-la, ne la séparez pas.</p>
      </Section>
    </ArticlePage>
  );
}
