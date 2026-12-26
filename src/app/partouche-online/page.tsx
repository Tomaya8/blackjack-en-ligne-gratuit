import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Partouche Online : Avis sur le Casino Gratuit et ses Jeux",
  description:
    "Partouche Online est-il vraiment gratuit ? Pcoins, cadeaux, blackjack en démo sans compte, conditions d'inscription : ce qu'il faut savoir avant de jouer.",
  alternates: { canonical: "/partouche-online" },
};

const faq = [
  { question: "Partouche Online est-il gratuit ?", answer: "Oui. Tous les jeux se jouent en Pcoins, une monnaie virtuelle, et le site indique qu'on n'y mise jamais d'argent." },
  { question: "Peut-on gagner de l'argent sur Partouche Online ?", answer: "Pas d'argent. Le site annonce des cadeaux, des crédits de jeu et des cartes à collectionner." },
  { question: "Peut-on jouer sans s'inscrire ?", answer: "Oui, en démo, au moins sur le blackjack. Il faut un compte pour jouer avec des Pcoins et participer aux cadeaux." },
  { question: "Partouche a-t-il un casino en ligne en argent réel en France ?", answer: "Non. Les jeux de casino en argent réel ne sont pas autorisés en ligne en France." },
];

export default function PartoucheOnlinePage() {
  return (
    <ArticlePage
      crumb="Partouche Online"
      parent={{ label: "Blackjack gratuit", href: "/blackjack-gratuit" }}
      title="Partouche Online : notre avis sur le casino gratuit"
      answer={<p>Partouche Online est le site de jeux gratuits du groupe de casinos Partouche. On y joue avec une monnaie virtuelle, sans miser d&apos;argent. C&apos;est une option sérieuse pour s&apos;amuser, moins pour apprendre la stratégie du blackjack.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-gratuit", label: "Notre table avec conseils de stratégie" },
        { href: "/blackjack-demo", label: "Comparatif des blackjacks en démo" },
        { href: "/casino-social", label: "Les autres casinos sociaux" },
        { href: "/blackjack-france", label: "Blackjack en ligne en France : la loi" },
      ]}
      sources={[
        { href: "https://online.partouche.com/", label: "Partouche Online, page d'accueil" },
        { href: "https://online.partouche.com/jeux-casino-gratuit/blackjack-classic", label: "Partouche Online, blackjack" },
        { href: "https://online.partouche.com/cgu", label: "Partouche Online, conditions générales d'utilisation" },
      ]}
    >
      <Section title="L'essentiel">
        <p>Site consulté le 26 décembre 2026. Nous n&apos;avons aucun lien avec le Groupe Partouche.</p>
        <DataTable
          head={["Point", "Ce que nous avons constaté"]}
          rows={[
            ["Prix", "Gratuit, aucun dépôt"],
            ["Monnaie", "Pcoins, sans valeur en argent"],
            ["Sans compte", "Démo possible sur le blackjack"],
            ["Âge minimum", "18 ans"],
            ["À gagner", "Cadeaux, crédits de jeu, cartes à collectionner"],
            ["Jeux", "Machines à sous, roulette en direct, bingo, vidéo poker, blackjack, punto banco"],
          ]}
        />
      </Section>
      <Section title="Le blackjack de Partouche Online">
        <List
          items={[
            "Six jeux de 52 cartes, comme dans les casinos français.",
            "Le croupier tire jusqu'à 16 et reste à partir de 17.",
            "Le blackjack est payé 3 pour 2.",
            "Un bouton « Jouer en démo, sans compte » lance la table immédiatement.",
          ]}
        />
        <p>
          Ces règles sont proches de celles de notre table. Le même <Link href="/blackjack-europeen" className="text-primary underline">tableau de stratégie européen</Link>{" "}peut donc servir de guide.
        </p>
      </Section>
      <Section title="Comment obtenir des Pcoins">
        <List
          items={[
            "La Daily Wheel, une roue gratuite, se relance toutes les trois heures. Elle annonce jusqu'à 77 777 Pcoins par tour.",
            "Le calendrier offre un cadeau par jour.",
            "Les gains réalisés sur les jeux s'ajoutent au solde quand on est connecté.",
          ]}
        />
      </Section>
      <Section title="Notre avis">
        <DataTable
          head={["Points forts", "Limites"]}
          rows={[
            ["Aucun argent en jeu", "Un compte avec nom et date de naissance est demandé pour les cadeaux"],
            ["Exploité par un groupe de casinos français connu", "Pas de conseil de stratégie annoncé sur la page du blackjack"],
            ["Large choix de jeux", "Le blackjack n'est qu'un jeu parmi beaucoup de machines à sous"],
          ]}
        />
        <p>Même sans argent, fixez-vous un temps de jeu : les roues à relancer toutes les trois heures sont faites pour vous faire revenir.</p>
      </Section>
    </ArticlePage>
  );
}
