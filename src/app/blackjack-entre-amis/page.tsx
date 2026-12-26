import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Blackjack entre Amis en Ligne ou à la Maison : 4 Idées",
  description:
    "Jouer au blackjack entre amis sans argent : défi du jour à comparer, table privée en ligne, tournoi de 15 manches ou soirée à la maison. Règles et organisation.",
  alternates: { canonical: "/blackjack-entre-amis" },
};

const faq = [
  { question: "Peut-on jouer au blackjack en ligne avec des amis gratuitement ?", answer: "Oui. bloob.io permet d'inviter jusqu'à trois amis par lien, sans compte. Sur notre site, chacun joue le même défi du jour et vous comparez vos scores." },
  { question: "Comment jouer au blackjack à deux ?", answer: "À la maison, l'un tient la banque et l'autre joue, puis on échange toutes les dix mains. En ligne, faites chacun le défi du jour." },
  { question: "A-t-on le droit de jouer de l'argent entre amis ?", answer: "Nous conseillons des jetons sans valeur : c'est plus simple, et la soirée reste un jeu. L'organisation de jeux d'argent est encadrée par la loi." },
];

export default function EntreAmisPage() {
  return (
    <ArticlePage
      crumb="Entre amis"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="Blackjack entre amis : quatre façons de jouer sans argent"
      answer={<p>À distance, le plus simple est de jouer tous le même défi du jour et d&apos;envoyer son score dans le groupe. Pour une vraie table commune en ligne, utilisez un site avec partie privée. À la maison, un jeu de cartes suffit.</p>}
      tool={<GameCta title="Lancez le défi à votre groupe" text="Dix mains, le même sabot pour tout le monde. Un bouton partage votre score à la fin." href="/#jouer" label="Jouer le défi du jour" />}
      faq={faq}
      related={[
        { href: "/jeu-21-cartes", label: "Le 21 à la maison : règles simples" },
        { href: "/blog/defi-blackjack-strategie", label: "Faire un bon score au défi" },
        { href: "/materiel-blackjack", label: "Tapis, sabot et jetons" },
        { href: "/application-blackjack", label: "Applications multijoueurs" },
      ]}
    >
      <Section title="Quelle formule choisir ?">
        <DataTable
          head={["Formule", "Joueurs", "Compte nécessaire", "Idéale pour"]}
          rows={[
            ["Défi du jour", "Sans limite", "Non", "Un groupe de discussion, un rendez-vous quotidien"],
            [<a key="b" href="https://bloob.io/fr/blackjack" target="_blank" rel="noopener" className="text-primary underline">Table privée sur bloob.io</a>, "Vous et trois amis", "Non", "Jouer en même temps à distance"],
            ["Tournoi à la maison", "3 à 8", "Non", "Une soirée"],
            ["Le 21 simplifié", "2 à 8", "Non", "Avec des débutants"],
          ]}
        />
      </Section>
      <Section title="Le défi en groupe, mode d'emploi">
        <List
          ordered
          items={[
            "Chacun ouvre le défi du jour sur son téléphone et joue ses dix mains.",
            "Le bouton de partage envoie le score et la date dans votre conversation.",
            "Additionnez les scores du lundi au dimanche : le total le plus élevé gagne la semaine.",
          ]}
        />
        <p>Seul le premier essai de la journée compte, donc personne ne peut recommencer jusqu&apos;à trouver la bonne suite.</p>
      </Section>
      <Section title="Un tournoi en 15 manches">
        <List
          ordered
          items={[
            "Donnez 20 jetons à chacun. La mise va de 1 à 5 jetons.",
            "La banque change de joueur toutes les trois manches.",
            "Annoncez les totaux après la douzième manche : les dernières mises deviennent tactiques.",
            "Après la quinzième, celui qui a le plus de jetons gagne. En cas d'égalité, une main décisive départage.",
          ]}
        />
        <p>Imprimez le <Link href="/strategie-blackjack" className="text-primary underline">tableau de stratégie</Link> pour les débutants : tout le monde part ainsi avec les mêmes chances.</p>
      </Section>
    </ArticlePage>
  );
}
