import type { Metadata } from "next";
import ArticlePage, { DataTable, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Assurance au Blackjack : Faut-il la Prendre ?",
  description:
    "L'assurance au blackjack coûte la moitié de la mise et paie 2 pour 1 si le croupier a un blackjack. Le calcul montre pourquoi il vaut mieux la refuser.",
  alternates: { canonical: "/assurance-blackjack" },
};

const faq = [
  { question: "Quand propose-t-on l'assurance ?", answer: "Quand la carte visible du croupier est un As, après la distribution de vos deux cartes et avant que vous ne tiriez une autre carte." },
  { question: "Faut-il s'assurer avec un blackjack ?", answer: "Non plus. Vous échangez un gain moyen d'environ 1,04 fois la mise contre un gain certain de 1 fois la mise." },
  { question: "L'assurance est-elle parfois rentable ?", answer: "Seulement si plus d'un tiers des cartes restantes valent 10. C'est ce que cherchent à repérer les compteurs de cartes." },
];

export default function AssurancePage() {
  return (
    <ArticlePage
      crumb="Assurance"
      title="L'assurance au blackjack : faut-il la prendre ?"
      answer={<p>Non. L&apos;assurance paie 2 pour 1, mais le croupier n&apos;a un blackjack que dans 30,9 % des cas quand il montre un As. Il faudrait 33,3 % pour que le pari soit équilibré.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-side-bets", label: "Les autres paris annexes" },
        { href: "/regles-blackjack", label: "Règles du blackjack" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie" },
        { href: "/blackjack-gratuit", label: "Partie gratuite" },
      ]}
      sources={[{ href: "https://bdoc.ofdt.fr/doc_num.php?explnum_id=12029", label: "Arrêté du 14 mai 2007, article 55-4 (Journal officiel du 17 mai 2007)" }]}
    >
      <Section title="Comment fonctionne l'assurance">
        <p>Le croupier montre un As. Vous pouvez miser jusqu&apos;à la moitié de votre mise de départ sur la ligne « assurance ». Dans les casinos français, le règlement fixe cette mise à la moitié exactement.</p>
        <DataTable
          caption="Exemple avec une mise de 20 € et une assurance de 10 €"
          head={["Situation", "Main principale", "Assurance", "Total"]}
          rows={[
            ["Le croupier a un blackjack", "−20 €", "+20 €", "0 €"],
            ["Pas de blackjack, vous gagnez", "+20 €", "−10 €", "+10 €"],
            ["Pas de blackjack, vous perdez", "−20 €", "−10 €", "−30 €"],
          ]}
        />
      </Section>
      <Section title="Le calcul">
        <p>
          Dans un sabot de six jeux, il y a 96 cartes valant 10 sur les 311 qui restent une fois l&apos;As du croupier sorti,
          soit 30,9 %. Sur 100 € d&apos;assurance, vous récupérez en moyenne 61,70 € de gains et perdez 69,10 € de mises.
          La différence, 7,40 €, est le coût du pari.
        </p>
        <p>C&apos;est environ quinze fois plus que l&apos;avantage du casino sur une main bien jouée. L&apos;assurance ne protège donc pas votre mise : c&apos;est un second pari, et il est mauvais.</p>
      </Section>
    </ArticlePage>
  );
}
