import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Casino Social : Jouer Sans Argent Réel, Sites Comparés",
  description:
    "Casino social : définition, sites gratuits comparés (GameTwist, MyJackpot, Partouche Online), prix des jetons et blackjack disponible ou non.",
  alternates: { canonical: "/casino-social" },
};

const faq = [
  { question: "Peut-on gagner de l'argent sur un casino social ?", answer: "Non. Les jetons gagnés restent sur le site. Certains sites offrent des cadeaux, jamais la valeur des jetons en argent." },
  { question: "Un casino social est-il vraiment gratuit ?", answer: "On peut jouer sans payer grâce aux bonus quotidiens. Mais beaucoup de sites vendent des jetons quand le solde est vide." },
  { question: "GameTwist propose-t-il du blackjack ?", answer: "Oui : Blackjack Live, Lux Blackjack et Royal Crown Blackjack sont présentés sur le site, en monnaie virtuelle." },
];

export default function CasinoSocialPage() {
  return (
    <ArticlePage
      crumb="Casino social"
      parent={{ label: "Blackjack gratuit", href: "/blackjack-gratuit" }}
      title="Casino social : jouer sans argent réel"
      answer={<p>Un casino social propose des jeux de casino avec une monnaie virtuelle. On n&apos;y gagne pas d&apos;argent, mais on peut parfois en dépenser pour acheter des jetons. Pour le blackjack, GameTwist est le plus complet des trois sites comparés ici.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-gratuit", label: "Blackjack gratuit, sans compte ni achat" },
        { href: "/partouche-online", label: "Partouche Online : notre avis" },
        { href: "/application-blackjack", label: "Applications de blackjack" },
        { href: "/video-poker-gratuit", label: "Vidéo poker gratuit" },
      ]}
      sources={[
        { href: "https://www.gametwist.com/fr/", label: "GameTwist" },
        { href: "https://www.myjackpot.fr/", label: "MyJackpot.fr" },
        { href: "https://online.partouche.com/", label: "Partouche Online" },
      ]}
    >
      <Section title="Trois sites comparés">
        <p>Informations relevées sur les sites le 26 décembre 2026.</p>
        <DataTable
          head={["Site", "Monnaie", "Blackjack", "Jetons gratuits"]}
          rows={[
            ["GameTwist", "Twists", "Oui, dont une table à plusieurs", "100 000 à l'inscription, bonus quotidien, roue"],
            ["MyJackpot.fr", "Chips", "Non présenté : surtout des machines à sous", "Roue de bonus plusieurs fois par jour"],
            ["Partouche Online", "Pcoins", "Oui, avec démo sans compte", "Roue toutes les trois heures, calendrier"],
          ]}
        />
      </Section>
      <Section title="Ce que « gratuit » veut dire">
        <List
          items={[
            "Vous recevez des jetons à l'inscription, puis un peu chaque jour.",
            "Quand le solde est vide, vous attendez le prochain bonus ou vous achetez un lot de jetons.",
            "L'application GameTwist annonce des achats de 0,99 € à 299,99 € sur Google Play.",
            "Un jeton acheté ne se revend pas et ne se convertit pas en argent.",
          ]}
        />
      </Section>
      <Section title="Casino social ou simple jeu gratuit ?">
        <DataTable
          head={["", "Casino social", "Jeu gratuit comme le nôtre"]}
          rows={[
            ["Compte", "Le plus souvent nécessaire", "Non"],
            ["Achats", "Possibles", "Aucun"],
            ["Autres joueurs", "Souvent", "Non, hors défi du jour partagé"],
            ["Conseils de stratégie", "Rares", "Après chaque décision"],
          ]}
        />
        <p>Si vous voulez apprendre, commencez par la <Link href="/blackjack-gratuit" className="text-primary underline">table gratuite</Link>. Si vous cherchez du monde autour de la table, un casino social ou une <Link href="/application-blackjack" className="text-primary underline">application multijoueur</Link> convient mieux.</p>
      </Section>
      <Section title="Garder le contrôle">
        <p>
          L&apos;absence de gain n&apos;empêche pas de dépenser trop. Désactivez les achats en un clic, fixez une durée et arrêtez si le jeu cesse d&apos;être un plaisir. Joueurs Info Service répond au 09 74 75 13 13 (appel non surtaxé).
        </p>
      </Section>
    </ArticlePage>
  );
}
