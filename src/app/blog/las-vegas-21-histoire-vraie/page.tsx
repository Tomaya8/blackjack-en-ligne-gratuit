import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Las Vegas 21 : la Vraie Histoire Derrière le Film",
  description:
    "Las Vegas 21 est-il tiré d'une histoire vraie ? L'équipe de blackjack du MIT, Jeff Ma, ce que le film a inventé et comment fonctionnait leur méthode.",
  alternates: { canonical: "/blog/las-vegas-21-histoire-vraie" },
};

const faq = [
  { question: "Las Vegas 21 est-il une histoire vraie ?", answer: "En partie. L'équipe de blackjack du MIT a bien existé, mais une grande partie de l'intrigue a été inventée pour le film." },
  { question: "Qui est le vrai Ben Campbell ?", answer: "Le personnage est inspiré de Jeff Ma, ancien étudiant du MIT." },
  { question: "Compter les cartes est-il illégal ?", answer: "Compter de tête n'est pas une tricherie, mais un casino peut refuser de vous laisser jouer." },
];

export default function LasVegas21Page() {
  return (
    <ArticlePage
      crumb="Las Vegas 21"
      parent={{ label: "Blog", href: "/blog" }}
      title="Las Vegas 21 : la vraie histoire derrière le film"
      answer={<p>L&apos;équipe de blackjack du MIT a réellement existé et a gagné de l&apos;argent en comptant les cartes, de 1979 au début des années 2000. Le film de 2008 en reprend l&apos;idée, mais invente l&apos;essentiel de l&apos;intrigue.</p>}
      faq={faq}
      related={[
        { href: "/blog/comptage-cartes-guide", label: "Le comptage de cartes expliqué" },
        { href: "/strategie-blackjack", label: "La stratégie de base, première étape" },
        { href: "/blog/comment-gagner-au-blackjack", label: "Peut-on gagner au blackjack ?" },
        { href: "/blackjack-gratuit", label: "Jouer gratuitement" },
      ]}
      sources={[
        { href: "https://fr.wikipedia.org/wiki/Las_Vegas_21", label: "Wikipédia, Las Vegas 21" },
        { href: "https://en.wikipedia.org/wiki/MIT_Blackjack_Team", label: "Wikipedia (en anglais), MIT Blackjack Team" },
        { href: "https://en.wikipedia.org/wiki/21_(2008_film)", label: "Wikipedia (en anglais), 21 (film de 2008)" },
      ]}
    >
      <Section title="Le film en bref">
        <DataTable
          head={["Élément", "Détail"]}
          rows={[
            ["Titre original", "21"],
            ["Sortie en France", "4 juin 2008"],
            ["Réalisateur", "Robert Luketic"],
            ["Acteurs", "Jim Sturgess, Kevin Spacey, Kate Bosworth, Laurence Fishburne, Aaron Yoo"],
            ["D'après", "Bringing Down the House, de Ben Mezrich (2003)"],
            ["Entrées en France", "707 919"],
          ]}
        />
      </Section>
      <Section title="Ce qui est vrai">
        <List
          items={[
            "Des étudiants et anciens étudiants du MIT ont formé des équipes de comptage à partir de 1979.",
            "Ben Campbell est inspiré de Jeff Ma, et Micky Rosa de J.P. Massar et Johnny Chang.",
            "Les rôles étaient partagés : des guetteurs comptaient à petites mises, puis un gros joueur arrivait quand la table devenait favorable.",
          ]}
        />
      </Section>
      <Section title="Ce que le film invente">
        <List
          items={[
            "Le professeur qui dirige tout : l'équipe a toujours été gérée par des étudiants et d'anciens étudiants.",
            "La mort du père et l'histoire d'amour du héros : Jeff Ma a indiqué que rien de cela ne venait de sa vie.",
            "Le livre lui-même prend des libertés avec les personnages et les événements.",
          ]}
        />
      </Section>
      <Section title="Pourquoi leur méthode fonctionnait">
        <p>
          Quand il reste beaucoup de 10 et d&apos;As dans le sabot, le joueur est avantagé : il fait plus de blackjacks, payés 3 pour 2, et le
          croupier saute plus souvent. En comptant, l&apos;équipe savait quand miser gros. Le gain par main restait faible, d&apos;où
          l&apos;intérêt de jouer à plusieurs, avec un gros capital.
        </p>
        <p>
          La méthode suppose un sabot distribué sur plusieurs mains. Elle ne marche pas avec un mélangeur continu ni avec un jeu en ligne qui remélange à chaque main. Le détail est
          dans notre <Link href="/blog/comptage-cartes-guide" className="text-primary underline">guide du comptage</Link>.
        </p>
      </Section>
    </ArticlePage>
  );
}
