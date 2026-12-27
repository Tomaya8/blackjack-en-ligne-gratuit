import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Black Jack FDJ à 2 € : Règles, Lots et Chances de Gagner",
  description:
    "Black Jack illiko, le jeu à gratter à 2 € : comment jouer, tableau des lots, 22,4 % de tickets gagnants et comparaison avec le Maxi Black Jack à 5 €.",
  alternates: { canonical: "/black-jack-fdj" },
};

const faq = [
  { question: "Comment jouer au Black Jack à gratter ?", answer: "Grattez la main de la banque, puis vos quatre jeux. Chaque nombre supérieur à celui de la banque vous fait gagner la somme associée. Un 21 double cette somme." },
  { question: "Quelles sont les chances de gagner au Black Jack FDJ ?", answer: "22,4 %, soit un ticket sur 4,5 environ. Mais trois tickets gagnants sur dix ne rapportent que 2 €, le prix du ticket." },
  { question: "Quel est le gain maximum ?", answer: "40 000 €. Il y a trois lots de ce montant pour 4,5 millions de tickets, soit une chance sur 1,5 million." },
  { question: "Black Jack ou Maxi Black Jack ?", answer: "Le Maxi redistribue un peu plus (71 % contre 68,5 %) et gagne un peu plus souvent, mais il coûte 5 € au lieu de 2 €. À budget égal, la perte moyenne est proche." },
];

export default function BlackJackFdjPage() {
  return (
    <ArticlePage
      crumb="Black Jack FDJ"
      title="Black Jack de la FDJ : règles, lots et chances du ticket à 2 €"
      answer={<p>Le Black Jack illiko coûte 2 € et permet de gagner jusqu&apos;à 40 000 €. Selon le règlement, 22,4 % des tickets sont gagnants et 68,5 % des mises sont redistribuées. En moyenne, un ticket rend 1,37 €.</p>}
      faq={faq}
      related={[
        { href: "/maxi-black-jack-fdj", label: "Maxi Black Jack à 5 €" },
        { href: "/blackjack-gratuit", label: "Jouer au vrai blackjack, gratuitement" },
        { href: "/regles-blackjack", label: "Règles du blackjack" },
        { href: "/jeu-responsable", label: "Jeu responsable" },
      ]}
      sources={[
        { href: "https://cdn-media.fdj.fr/static/contrib/files/pdf/reglement-blackjack-dec-2025.pdf", label: "Règlement du jeu « Black Jack » en ligne, FDJ (applicable au 29 décembre 2025)" },
        { href: "https://cdn-media.fdj.fr/static/contrib/files/pdf/2021-reautorisation-reglement-particulier-du-jeu-de-grattage-blackjack.pdf", label: "Règlement du jeu de grattage « Black Jack » en point de vente, FDJ (modifié le 15 octobre 2021)" },
      ]}
    >
      <Section title="Les règles">
        <List
          ordered
          items={[
            "Grattez la zone « Banque ». Elle cache un nombre de 17 à 20.",
            "Grattez vos quatre jeux. Chacun cache un nombre de 13 à 21 et une somme.",
            "Chaque nombre supérieur à celui de la banque vous fait gagner la somme indiquée. À égalité, vous ne gagnez rien.",
            "Un 21 double la somme. Si plusieurs jeux gagnent, les gains s'additionnent.",
          ]}
        />
        <p>Le jeu existe en point de vente et sur le site de la FDJ, avec le même tableau de lots.</p>
      </Section>
      <Section title="Le tableau des lots">
        <p>Pour chaque bloc de 4,5 millions de tickets, soit 9 millions d&apos;euros de ventes :</p>
        <DataTable
          head={["Lot", "Nombre", "Une chance sur"]}
          rows={[
            ["40 000 €", "3", "1 500 000"],
            ["1 000 €", "23", "195 652"],
            ["200 €", "1 000", "4 500"],
            ["50 €", "10 588", "425"],
            ["20 €", "61 890", "73"],
            ["10 €", "151 960", "30"],
            ["4 €", "483 800", "9,3"],
            ["2 €", "300 000", "15"],
          ]}
        />
        <p>Environ un ticket sur six rapporte plus que son prix. Un gain de 50 € ou plus arrive une fois sur 387.</p>
      </Section>
      <Section title="Black Jack ou Maxi Black Jack ?">
        <DataTable
          head={["", "Black Jack", "Maxi Black Jack"]}
          rows={[
            ["Prix", "2 €", "5 €"],
            ["Gain maximum", "40 000 €", "600 000 €"],
            ["Tickets gagnants", "22,4 %", "26,6 %"],
            ["Part redistribuée", "68,5 %", "71 % à l'étape 1"],
            ["Perte moyenne par ticket", "0,63 €", "1,45 €"],
            ["Chance du gros lot", "1 sur 1,5 million", "1 sur 4,5 millions"],
          ]}
        />
        <p>Le détail du second, avec son étape digitale, est dans notre page <Link href="/maxi-black-jack-fdj" className="text-primary underline">Maxi Black Jack FDJ</Link>.</p>
      </Section>
      <GameCta title="Le vrai blackjack, lui, se joue" text="Sur un ticket, tout est décidé à l'impression. À notre table, c'est vous qui choisissez, avec des jetons fictifs." />
    </ArticlePage>
  );
}
