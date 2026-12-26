import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Règles du Blackjack : Comment Jouer, Simplement (PDF)",
  description:
    "Les règles du black jack expliquées simplement : valeur des cartes, déroulement, double, séparation, assurance et règles officielles des casinos français.",
  alternates: { canonical: "/regles-blackjack" },
};

const faq = [
  { question: "Quel est le but du blackjack ?", answer: "Avoir un total plus élevé que celui du croupier sans dépasser 21. Vous gagnez aussi si le croupier dépasse 21 et que vous êtes encore en jeu." },
  { question: "Que se passe-t-il en cas d'égalité ?", answer: "La main est nulle et vous récupérez votre mise. Seule exception : un blackjack bat un 21 fait avec trois cartes ou plus." },
  { question: "Combien de joueurs peuvent jouer ?", answer: "Sept joueurs assis au maximum à une table de casino en France. Chacun joue contre le croupier, pas contre les autres." },
  { question: "Le croupier peut-il choisir ?", answer: "Non. Il tire jusqu'à 16 et reste à partir de 17." },
  { question: "Quand peut-on séparer ses cartes ?", answer: "Quand les deux premières ont la même valeur. Un casino peut exiger deux cartes identiques, par exemple deux rois plutôt qu'un roi et une dame." },
];

export default function ReglesBlackjackPage() {
  return (
    <ArticlePage
      crumb="Règles du blackjack"
      title="Règles du blackjack : comment jouer"
      answer={<p>Vous recevez deux cartes et vous jouez contre le croupier. Le plus proche de 21 gagne, mais celui qui dépasse 21 perd. Vous décidez de prendre d&apos;autres cartes ou de vous arrêter.</p>}
      tool={
        <div className="flex flex-wrap gap-3 mb-10">
          <Link href="/blackjack-gratuit" className="bg-accent hover:bg-accent-dark text-card-black font-bold px-5 py-3 rounded-lg transition-colors">
            Essayer une partie gratuite
          </Link>
          <a href="/regles-blackjack.pdf" download className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-lg transition-colors">
            Règles du blackjack en PDF
          </a>
        </div>
      }
      faq={faq}
      related={[
        { href: "/valeur-cartes-blackjack", label: "Valeur des cartes" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie" },
        { href: "/assurance-blackjack", label: "L'assurance expliquée" },
        { href: "/blackjack-side-bets", label: "Side bets : 21+3 et paire parfaite" },
        { href: "/jeu-21-cartes", label: "Jouer au 21 entre amis" },
        { href: "/croupier-blackjack", label: "Le rôle du croupier" },
        { href: "/blackjack-casino", label: "Première fois au casino" },
        { href: "/guide-blackjack", label: "Le guide en cinq étapes" },
      ]}
      sources={[{ href: "https://bdoc.ofdt.fr/doc_num.php?explnum_id=12029", label: "Arrêté du 14 mai 2007, articles 55-4 et 55-5 (Journal officiel du 17 mai 2007)" }]}
    >
      <Section title="La valeur des cartes">
        <DataTable
          head={["Carte", "Valeur"]}
          rows={[
            ["2 à 10", "Leur chiffre"],
            ["Valet, dame, roi", "10"],
            ["As", "1 ou 11, au plus favorable"],
          ]}
        />
        <p>Un As avec une carte valant 10, dès la distribution, forme un blackjack : la meilleure main du jeu. Voir <Link href="/valeur-cartes-blackjack" className="text-primary underline">la valeur des cartes en détail</Link>.</p>
      </Section>
      <Section title="Le déroulement d'une main">
        <List
          ordered
          items={[
            "Vous posez votre mise.",
            "Le croupier vous donne deux cartes visibles et en prend une pour lui.",
            "Vous jouez votre main jusqu'à ce que vous restiez ou dépassiez 21.",
            "Le croupier tire sa seconde carte, puis continue jusqu'à 17 au moins.",
            "Les totaux sont comparés et les mises réglées.",
          ]}
        />
        <p><strong className="text-text">Exemple.</strong> Vous avez 7 et 4, soit 11. Le croupier montre un 6. Vous doublez et recevez un 9 : 20. Le croupier tire un 10 (16), puis un 8 (24). Il saute, vous gagnez deux mises.</p>
      </Section>
      <Section title="Vos choix pendant la main">
        <DataTable
          head={["Action", "Effet", "Quand c'est possible"]}
          rows={[
            ["Tirer", "Une carte de plus", "Tant que vous êtes sous 21"],
            ["Rester", "Vous gardez votre total", "Toujours"],
            ["Doubler", "Mise doublée, une seule carte", "Sur les deux premières cartes"],
            ["Séparer", "Deux mains, une mise sur chacune", "Avec une paire"],
            ["Assurance", "Pari sur le blackjack du croupier", "S'il montre un As"],
            ["Abandonner", "Vous perdez la moitié de la mise", "Seulement si le casino le propose"],
          ]}
        />
      </Section>
      <Section title="Les gains">
        <DataTable
          head={["Résultat", "Gain pour 10 € misés"]}
          rows={[
            ["Main gagnée", "10 €"],
            ["Blackjack (3 pour 2)", "15 €"],
            ["Assurance gagnée (2 pour 1)", "10 € pour 5 € d'assurance"],
            ["Égalité", "0 €, mise rendue"],
            ["Main perdue", "−10 €"],
          ]}
        />
      </Section>
      <Section id="regles-officielles" title="Les règles officielles dans les casinos français">
        <p>Elles sont fixées par un arrêté du ministère de l&apos;Intérieur. Voici l&apos;essentiel, d&apos;après le texte de 2007.</p>
        <List
          items={[
            "Le jeu se pratique avec six jeux de 52 cartes, et les cinq premières cartes sont brûlées.",
            "Toutes les cartes sont distribuées faces visibles. Le croupier n'a pas de carte cachée.",
            "Le croupier tire jusqu'à 16 et reste à 17, y compris avec un As compté 11.",
            "Vous pouvez doubler sur vos deux premières cartes, quel que soit le total.",
            "Les paires peuvent être séparées, puis séparées de nouveau. Les As séparés ne reçoivent qu'une carte chacun.",
            "Un 21 obtenu après séparation d'As ou de 10 n'est pas un blackjack.",
            "Un casino peut interdire de tirer sur 21 et ajouter l'abandon à son règlement.",
          ]}
        />
        <p>Aux États-Unis, le croupier a une carte cachée et tire souvent sur 17 souple. Les différences sont dans la page <Link href="/blackjack-americain" className="text-primary underline">blackjack américain</Link>.</p>
      </Section>
      <Section title="Trois réflexes pour commencer">
        <List
          items={[
            "Avec 12 à 16, restez si le croupier montre 4, 5 ou 6. Il saute environ quatre fois sur dix.",
            "Avec 11, doublez contre 2 à 9.",
            "Refusez l'assurance.",
          ]}
        />
      </Section>
    </ArticlePage>
  );
}
