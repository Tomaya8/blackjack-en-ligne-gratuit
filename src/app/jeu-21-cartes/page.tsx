import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Jeu du 21 aux Cartes : Règles pour Jouer entre Amis",
  description:
    "Le jeu du 21 à la maison : matériel, règles simples, rôle de la banque, jetons et variantes pour jouer au blackjack entre amis avec un jeu de 52 cartes.",
  alternates: { canonical: "/jeu-21-cartes" },
};

const faq = [
  { question: "Peut-on jouer au 21 à deux ?", answer: "Oui. L'un tient la banque, l'autre joue. Échangez les rôles toutes les dix mains." },
  { question: "Combien de jeux de cartes faut-il ?", answer: "Un jeu de 52 cartes suffit jusqu'à trois joueurs. Au-delà, prenez-en deux et mélangez plus souvent." },
  { question: "Quelle est la différence entre le 21 et le blackjack ?", answer: "Le but est le même. Le mot « 21 » désigne souvent la version jouée à la maison, avec des règles simplifiées. Le blackjack de casino ajoute l'assurance, la séparation et le paiement à 3 pour 2." },
];

export default function Jeu21Page() {
  return (
    <ArticlePage
      crumb="Jeu du 21"
      title="Le jeu du 21 aux cartes : règles pour jouer entre amis"
      answer={<p>Chaque joueur reçoit deux cartes et cherche à s&apos;approcher de 21 sans le dépasser, contre la banque. Il suffit d&apos;un jeu de 52 cartes et de quelques jetons.</p>}
      faq={faq}
      related={[
        { href: "/valeur-cartes-blackjack", label: "Valeur des cartes" },
        { href: "/regles-blackjack", label: "Règles complètes du casino" },
        { href: "/blackjack-gratuit", label: "Jouer seul contre l'ordinateur" },
        { href: "/blackjack-entre-amis", label: "Organiser un tournoi entre amis" },
        { href: "/materiel-blackjack", label: "Tapis, sabot et jetons" },
      ]}
    >
      <Section title="Le matériel">
        <DataTable
          head={["Joueurs (sans la banque)", "Cartes", "Jetons par joueur"]}
          rows={[
            ["1 à 3", "1 jeu de 52", "20"],
            ["4 à 7", "2 jeux de 52", "20"],
          ]}
        />
        <p>Haricots, allumettes ou bouchons remplacent très bien les jetons. Le tapis est un confort, pas une nécessité.</p>
      </Section>
      <Section title="Une manche en cinq étapes">
        <List
          ordered
          items={[
            "Chacun pose sa mise, entre 1 et 5 jetons.",
            "La banque donne deux cartes à chaque joueur, faces visibles, et une seule pour elle.",
            "À tour de rôle, chaque joueur demande des cartes ou s'arrête. Au-dessus de 21, il perd sa mise.",
            "La banque tire jusqu'à avoir au moins 17, puis s'arrête.",
            "Si la banque dépasse 21, elle paie tous les joueurs restants. Sinon, elle paie ceux qui ont un meilleur total. À égalité, chacun reprend sa mise.",
          ]}
        />
        <p>Un As et une carte valant 10 dès la distribution rapportent 3 jetons pour 2 misés.</p>
      </Section>
      <Section title="Trois variantes simples">
        <List
          items={[
            <><strong className="text-text">Banque tournante.</strong> Le joueur qui fait un blackjack prend la banque à la manche suivante.</>,
            <><strong className="text-text">Règles complètes.</strong> Ajoutez le double et la séparation des paires quand tout le monde est à l&apos;aise.</>,
            <><strong className="text-text">Partie courte.</strong> Quinze manches, le même nombre de jetons au départ, et le plus riche gagne.</>,
          ]}
        />
      </Section>
      <Section title="Un avantage pour la banque">
        <p>
          La banque gagne un peu plus souvent, car elle joue en dernier : un joueur qui dépasse 21 perd même si la banque
          saute ensuite. Faites donc tourner le rôle. Pour réduire l&apos;écart, servez-vous du{" "}
          <Link href="/strategie-blackjack" className="text-primary underline">tableau de stratégie</Link>, qui est autorisé à la maison.
        </p>
      </Section>
    </ArticlePage>
  );
}
