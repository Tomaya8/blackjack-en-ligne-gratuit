import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Side Bets au Blackjack : 21+3, Paire Parfaite et Probabilités",
  description:
    "Les paris annexes du blackjack expliqués : 21+3 et paire parfaite, combinaisons, gains et probabilités calculées avec six jeux. Faut-il les jouer ?",
  alternates: { canonical: "/blackjack-side-bets" },
};

const faq = [
  { question: "Qu'est-ce que le 21+3 au blackjack ?", answer: "Un pari annexe sur vos deux premières cartes et la carte visible du croupier. Vous gagnez si ces trois cartes forment une couleur, une suite, un brelan ou une quinte flush." },
  { question: "Les side bets sont-ils rentables ?", answer: "Non. Avec le barème 30-20-10-5 et six jeux, le 21+3 coûte en moyenne 13,4 % de la mise, contre environ 0,5 % pour le jeu principal bien joué." },
  { question: "Peut-on gagner un side bet et perdre la main ?", answer: "Oui. Le pari annexe est réglé séparément de la main principale." },
];

export default function SideBetsPage() {
  return (
    <ArticlePage
      crumb="Side bets"
      title="Side bets au blackjack : 21+3 et paire parfaite"
      answer={<p>Un side bet est un pari annexe placé avant la distribution. Il peut payer jusqu&apos;à 30 fois la mise, mais il coûte bien plus cher que le jeu principal : 13,4 % de la mise en moyenne pour un 21+3 courant.</p>}
      faq={faq}
      related={[
        { href: "/assurance-blackjack", label: "L'assurance : faut-il la prendre ?" },
        { href: "/regles-blackjack", label: "Règles du blackjack" },
        { href: "/calculateur-blackjack", label: "Calculateur de probabilités" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie" },
      ]}
      sources={[{ href: "https://www.casino-annecy.com/black-jack-1169", label: "Casino d'Annecy, règles du black jack et barème du 21+3" }]}
    >
      <Section id="21-3" title="Le 21+3">
        <p>On regarde vos deux premières cartes et la carte visible du croupier, comme une main de poker à trois cartes. Voici le barème affiché par le casino d&apos;Annecy et les probabilités que nous avons calculées pour six jeux.</p>
        <DataTable
          head={["Combinaison", "Gain", "Probabilité"]}
          rows={[
            ["Quinte flush (suite de même couleur)", "30 pour 1", "0,21 %"],
            ["Brelan", "20 pour 1", "0,52 %"],
            ["Suite", "10 pour 1", "3,10 %"],
            ["Couleur", "5 pour 1", "5,84 %"],
            ["Rien", "Mise perdue", "90,32 %"],
          ]}
        />
        <p>Vous touchez donc quelque chose environ une fois sur dix. Sur 100 € misés de cette façon, vous perdez en moyenne 13,40 €. D&apos;autres casinos utilisent d&apos;autres barèmes : lisez toujours celui de la table.</p>
      </Section>
      <Section id="paire-parfaite" title="La paire parfaite (Perfect Pairs)">
        <p>Le pari porte seulement sur vos deux premières cartes. Il y a trois niveaux de paire. Le barème 25-12-6 ci-dessous est un exemple répandu.</p>
        <DataTable
          head={["Paire", "Exemple", "Gain", "Probabilité (6 jeux)"]}
          rows={[
            ["Parfaite : même symbole", "8♠ 8♠", "25 pour 1", "1,61 %"],
            ["Colorée : même couleur", "8♠ 8♣", "12 pour 1", "1,93 %"],
            ["Mixte : couleurs différentes", "8♠ 8♥", "6 pour 1", "3,86 %"],
          ]}
        />
        <p>Vous recevez une paire dans 7,4 % des mains. Avec ce barème, le pari coûte en moyenne 6,1 % de la mise.</p>
      </Section>
      <Section title="Faut-il les jouer ?">
        <List
          items={[
            "Pour perdre le moins possible, non : chaque euro placé en side bet coûte dix à vingt-cinq fois plus que sur la main principale.",
            "Si vous aimez le suspense, fixez un petit budget à part et comptez-le comme une dépense.",
            <>Pour les essayer sans rien perdre, activez « Paris annexes » sur notre <Link href="/blackjack-gratuit" className="text-primary underline">table gratuite</Link>.</>,
            "Un side bet ne change rien à la bonne façon de jouer votre main : suivez le tableau comme d'habitude.",
          ]}
        />
      </Section>
    </ArticlePage>
  );
}
