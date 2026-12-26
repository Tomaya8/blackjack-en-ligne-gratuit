import type { Metadata } from "next";
import GeoPage from "@/components/GeoPage";

export const metadata: Metadata = {
  title: "Blackjack en Ligne en France : Légalité, Options et Guide",
  description: "Tout savoir sur le blackjack en ligne en France : ce que la loi autorise, le rôle de l'ANJ et comment jouer gratuitement.",
  alternates: { canonical: "/blackjack-france" },
};

export default function BlackjackFrancePage() {
  return (
    <GeoPage
      country="France"
      slug="blackjack-france"
      intro="En France, le blackjack en argent réel se joue dans les casinos physiques. En ligne, les jeux de casino ne font pas partie des jeux autorisés. Voici ce que dit le cadre français et comment jouer gratuitement."
      legalStatus="Le blackjack en ligne en argent réel n'est pas autorisé en France. L'ANJ (Autorité Nationale des Jeux) agrée uniquement des sites de paris sportifs, de paris hippiques et de poker."
      legalDetails={[
        "Aucune licence ANJ n'existe pour le blackjack, la roulette ou les machines à sous en ligne.",
        "Un site de casino qui se dit « agréé ANJ » donne une information fausse.",
        "Les casinos titulaires d'une licence étrangère, comme Curaçao, ne sont pas autorisés en France et n'offrent pas la protection de l'ANJ en cas de litige.",
        "L'ANJ publie la liste des sites interdits qu'elle a fait bloquer.",
        "Les jeux gratuits, sans mise ni gain réel, restent accessibles.",
        "Les jeux d'argent sont interdits aux moins de 18 ans.",
      ]}
      popularity="Le blackjack est le deuxième jeu de table le plus populaire en France après la roulette. L'intérêt pour le blackjack en ligne a considérablement augmenté ces dernières années, notamment grâce aux tables live avec croupiers francophones. Les joueurs français apprécient particulièrement le blackjack européen, joué traditionnellement dans les casinos du pays."
      options={[
        "Le blackjack gratuit en ligne, sans inscription ni argent réel",
        "Les tables des casinos physiques français, et les clubs de jeux à Paris",
        "Les applications mobiles à jetons fictifs (iOS et Android)",
        "Le poker en ligne sur un site agréé par l'ANJ, pour ceux qui cherchent un jeu de cartes en argent réel",
      ]}
      particularities={[
        "La France a une longue tradition de jeux de cartes : le « vingt-et-un » est considéré comme l'ancêtre du blackjack.",
        "Le marché en ligne français est plus restreint que celui de pays voisins, car il exclut les jeux de casino.",
        "La liste des opérateurs agréés est consultable sur anj.fr.",
      ]}
      faq={[
        { question: "Le blackjack en ligne est-il légal en France ?", answer: "Non, pas en argent réel. L'ANJ n'agrée que les paris sportifs, les paris hippiques et le poker en ligne. Le blackjack gratuit, sans mise ni gain, reste accessible." },
        { question: "Existe-t-il un casino en ligne agréé par l'ANJ ?", answer: "Non. Aucun agrément ANJ ne couvre les jeux de casino en ligne. Vérifiez toujours un opérateur dans la liste publiée sur anj.fr." },
        { question: "Où jouer au blackjack en argent réel en France ?", answer: "Dans un casino physique autorisé. Une pièce d'identité est demandée à l'entrée et l'accès est réservé aux majeurs." },
      ]}
    />
  );
}
