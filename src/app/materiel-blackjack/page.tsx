import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Tapis, Table et Sabot de Blackjack : Bien s'Équiper",
  description:
    "Quel tapis de black jack, quelle table, combien de jetons et de cartes pour jouer à la maison ? Dimensions, quantités et ce qui est vraiment utile.",
  alternates: { canonical: "/materiel-blackjack" },
};

const faq = [
  { question: "Quelle taille pour un tapis de blackjack ?", answer: "Les modèles pour la maison mesurent souvent 130 × 90 cm. Mesurez votre table : le tapis doit reposer entièrement dessus, avec la place des joueurs du même côté." },
  { question: "Combien de jetons faut-il ?", answer: "Une vingtaine par joueur suffit, plus une réserve égale pour la banque." },
  { question: "Un sabot est-il indispensable ?", answer: "Non, sauf à partir de quatre jeux de cartes, difficiles à tenir en main." },
];

export default function MaterielPage() {
  return (
    <ArticlePage
      crumb="Matériel"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="Table, tapis et sabot de blackjack : que faut-il vraiment ?"
      answer={<p>Pour une soirée à la maison, deux jeux de cartes, une centaine de jetons et un tapis suffisent. Le sabot et la table en demi-lune apportent l&apos;ambiance du casino, mais ne changent rien au jeu.</p>}
      faq={faq}
      related={[
        { href: "/jeu-21-cartes", label: "Règles simples pour jouer à la maison" },
        { href: "/blackjack-entre-amis", label: "Organiser un tournoi entre amis" },
        { href: "/croupier-blackjack", label: "Tenir la banque comme un croupier" },
        { href: "/regles-blackjack", label: "Règles à imprimer en PDF" },
      ]}
    >
      <Section title="Indispensable ou accessoire ?">
        <DataTable
          head={["Matériel", "Utilité", "Que choisir"]}
          rows={[
            ["Cartes", "Indispensable", "1 jeu de 52 cartes jusqu'à 3 joueurs, 2 jeux au-delà"],
            ["Jetons", "Très utile", "20 par joueur, en deux ou trois couleurs"],
            ["Tapis", "Confort", "Feutre, avec les cases imprimées"],
            ["Sabot", "Ambiance", "À partir de 4 jeux de cartes"],
            ["Table en demi-lune", "Luxe", "Seulement pour un usage régulier ou un événement"],
          ]}
        />
      </Section>
      <Section title="Choisir un tapis">
        <List
          items={[
            "Vérifiez l'inscription : « Blackjack pays 3 to 2 » correspond aux règles habituelles. Évitez les tapis marqués 6 to 5.",
            "Un tapis en demi-lune compte en général cinq à sept places, toutes face au croupier.",
            "Le feutre est le plus répandu. Le drap de laine est plus proche d'une table de casino, et plus cher.",
            "Un dessous antidérapant évite que tout glisse quand on ramasse les cartes.",
          ]}
        />
      </Section>
      <Section title="Les jetons : quelles valeurs ?">
        <DataTable
          caption="Exemple pour 100 unités par joueur"
          head={["Couleur", "Valeur", "Nombre par joueur"]}
          rows={[
            ["Blanc", "1", "10"],
            ["Rouge", "5", "8"],
            ["Vert", "25", "2"],
          ]}
        />
        <p>Prévoyez des petites valeurs : un blackjack payé 3 pour 2 sur une mise de 5 rapporte 7,5. Le plus simple est de miser des nombres pairs.</p>
      </Section>
      <GameCta title="Pas de tapis sous la main ?" text="Notre table s'ouvre en plein écran sur une tablette ou un ordinateur, avec trois couleurs de tapis." />
      <Section title="Et les mallettes tout compris ?">
        <p>
          Elles réunissent cartes, jetons et parfois un petit tapis. Avant d&apos;acheter, comptez les jetons : cent suffisent pour deux ou trois joueurs, pas pour six. Une mallette de poker convient aussi, il ne manque que le tapis.
        </p>
        <p>Pour savoir quoi en faire, commencez par les <Link href="/jeu-21-cartes" className="text-primary underline">règles du 21 à la maison</Link>.</p>
      </Section>
    </ArticlePage>
  );
}
