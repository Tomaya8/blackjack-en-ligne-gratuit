import type { Metadata } from "next";
import Link from "next/link";
import { DataTable, List, Section } from "@/components/ArticlePage";
import Breadcrumb from "@/components/Breadcrumb";
import FAQSchema from "@/components/FAQSchema";
import GameCta from "@/components/GameCta";
import GameSchema from "@/components/GameSchema";
import VideoPoker from "@/components/VideoPoker";

export const metadata: Metadata = {
  title: "Vidéo Poker Gratuit : Jouez Sans Inscription, avec Conseils",
  description:
    "Vidéo poker gratuit Jacks or Better, sans inscription ni téléchargement. Le jeu calcule le meilleur choix à chaque main. Règles, tableau des gains et stratégie.",
  alternates: { canonical: "/video-poker-gratuit" },
};

const faq = [
  { question: "Comment jouer au vidéo poker gratuitement ?", answer: "Le jeu en haut de cette page s'ouvre dans le navigateur, sans compte ni téléchargement. Les crédits sont fictifs." },
  { question: "Que veut dire Jacks or Better ?", answer: "« Valets ou mieux ». La plus petite combinaison payée est une paire de valets, de dames, de rois ou d'As." },
  { question: "Le vidéo poker est-il un jeu de hasard ?", answer: "Oui, les cartes sont tirées au hasard. Mais vos choix comptent : garder les bonnes cartes change le gain moyen." },
  { question: "Quelle différence avec le poker ?", answer: "Vous ne jouez contre personne. Pas de bluff ni d'enchères : seule la valeur de votre main est payée, selon un tableau fixe." },
  { question: "Pourquoi miser cinq crédits ?", answer: "Avec cinq crédits, la quinte royale paie 800 par crédit au lieu de 250. Les autres gains sont simplement proportionnels." },
];

export default function VideoPokerPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-5 md:py-8">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Vidéo poker gratuit" }]} />
      <h1 className="text-2xl md:text-4xl font-bold mb-2">Vidéo poker gratuit</h1>
      <p className="md:text-lg text-text-light mb-4 md:mb-6 max-w-3xl">
        Cinq cartes, vous gardez les meilleures, la machine remplace les autres. Sans inscription, avec le meilleur choix calculé à chaque main.
      </p>
      <VideoPoker />
      <GameSchema name="Vidéo poker gratuit" url="/video-poker-gratuit" description="Vidéo poker Jacks or Better avec des crédits fictifs. Le meilleur choix est calculé à chaque main." />

      <article className="max-w-3xl">
        <Section title="Les règles en quatre étapes">
          <List
            ordered
            items={[
              "Choisissez une mise de 1 à 5 crédits et distribuez : vous recevez cinq cartes d'un jeu de 52.",
              "Touchez les cartes que vous voulez garder. Vous pouvez en garder cinq, aucune, ou tout ce qui est entre les deux.",
              "Tirez : les autres cartes sont remplacées, une seule fois.",
              "Votre main finale est payée selon le tableau, à partir d'une paire de valets.",
            ]}
          />
        </Section>
        <Section title="Tableau des gains et chances">
          <DataTable
            head={["Combinaison", "Exemple", "Gain par crédit", "Une fois sur"]}
            rows={[
              ["Quinte royale", "10♠ V♠ D♠ R♠ A♠", "250, ou 800 avec 5 crédits", "40 391"],
              ["Quinte flush", "5♥ 6♥ 7♥ 8♥ 9♥", "50", "9 148"],
              ["Carré", "9♠ 9♥ 9♦ 9♣ 4♦", "25", "423"],
              ["Full", "R♠ R♦ R♣ 6♥ 6♠", "9", "87"],
              ["Couleur", "2♦ 6♦ 9♦ V♦ A♦", "6", "91"],
              ["Suite", "4♣ 5♦ 6♠ 7♥ 8♣", "4", "89"],
              ["Brelan", "7♠ 7♥ 7♦ 2♣ D♠", "3", "13"],
              ["Double paire", "V♠ V♦ 4♥ 4♣ 9♠", "2", "8"],
              ["Paire de valets ou mieux", "D♥ D♣ 3♠ 8♦ 10♣", "1", "5"],
            ]}
          />
          <p>
            Ce barème s&apos;appelle « 9/6 », pour les 9 du full et les 6 de la couleur. Avec cinq crédits et un jeu parfait, il rend 99,54 % des mises. Les fréquences viennent de{" "}
            <a href="https://wizardofodds.com/games/video-poker/tables/jacks-or-better/" target="_blank" rel="noopener" className="text-primary underline">Wizard of Odds</a> et supposent la meilleure stratégie. Au casino, comparez toujours ces deux lignes : beaucoup de machines paient moins.
          </p>
        </Section>
        <Section title="La stratégie : que garder ?">
          <p>Descendez la liste et arrêtez-vous à la première ligne qui correspond à votre main. Une « figure » désigne ici un valet, une dame, un roi ou un As.</p>
          <List
            ordered
            items={[
              "Carré, quinte flush ou quinte royale : gardez tout.",
              "Quatre cartes d'une quinte royale.",
              "Brelan, suite, couleur ou full.",
              "Quatre cartes d'une quinte flush.",
              "Double paire, puis paire de valets ou mieux.",
              "Trois cartes d'une quinte royale.",
              "Quatre cartes de la même couleur.",
              "Petite paire, de 2 à 10.",
              "Quatre cartes qui se suivent, ouvertes des deux côtés.",
              "Deux figures de la même couleur, puis trois cartes d'une quinte flush.",
              "Deux figures de couleurs différentes. Si vous en avez plus, gardez les deux plus basses.",
              "Un 10 et une figure de la même couleur, sauf l'As, puis une figure seule.",
              "Rien de tout cela : changez les cinq cartes.",
            ]}
          />
          <p>
            Cette stratégie simplifiée est celle de <a href="https://wizardofodds.com/games/video-poker/strategy/jacks-or-better/9-6/simple/" target="_blank" rel="noopener" className="text-primary underline">Wizard of Odds</a>. Elle rend 99,46 %, presque autant que le jeu parfait.
          </p>
        </Section>
        <Section title="Trois erreurs fréquentes">
          <List
            items={[
              <><strong className="text-text">Garder une carte haute avec une petite paire.</strong> Avec 4-4 et un As, gardez seulement les 4 : la troisième carte réduit vos chances de brelan.</>,
              <><strong className="text-text">Casser une paire de valets pour une couleur.</strong> La paire rapporte 1,54 crédit en moyenne, quatre cartes d&apos;une couleur environ 1,2.</>,
              <><strong className="text-text">Courir après une suite avec un trou au milieu.</strong> Quatre cartes seulement la complètent, contre huit pour une suite ouverte.</>,
            ]}
          />
        </Section>
        <GameCta title="Vous aimez les jeux où l'on décide ?" text="Au blackjack aussi, chaque choix change vos chances. La table est gratuite et le conseiller vous guide." />
        <Section title="Vidéo poker, poker ou blackjack ?">
          <DataTable
            head={["", "Vidéo poker", "Poker", "Blackjack"]}
            rows={[
              ["Contre qui ?", "Une machine", "D'autres joueurs", "Le croupier"],
              ["Vos décisions", "Une par main", "Nombreuses, avec bluff", "Une à quatre par main"],
              ["En ligne en France, en argent réel", "Non autorisé", "Autorisé chez les opérateurs agréés", "Non autorisé"],
            ]}
          />
          <p>Pour la situation des jeux de casino en ligne, voyez <Link href="/blackjack-france" className="text-primary underline">ce que dit la loi en France</Link>.</p>
        </Section>
        <FAQSchema items={faq} />
      </article>
    </div>
  );
}
