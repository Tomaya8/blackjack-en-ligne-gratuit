import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FAQSchema from "@/components/FAQSchema";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Guide du Blackjack : Apprendre à Jouer, Étape par Étape",
  description:
    "Le guide du blackjack en cinq étapes : règles, bonnes décisions, chances réelles, visite au casino et parties entre amis. Chaque étape se pratique sur une table gratuite.",
  alternates: { canonical: "/guide-blackjack" },
};

const steps = [
  {
    title: "Comprendre le jeu",
    text: "Une dizaine de minutes suffisent pour savoir compter ses points et jouer une première main.",
    links: [
      { href: "/regles-blackjack", title: "Les règles", desc: "Déroulement d'une main et règles des casinos français." },
      { href: "/valeur-cartes-blackjack", title: "La valeur des cartes", desc: "As, figures, mains souples et mains dures." },
      { href: "/assurance-blackjack", title: "L'assurance", desc: "Ce que c'est, et pourquoi la refuser." },
      { href: "/blog/glossaire-termes-blackjack", title: "Le glossaire", desc: "Tous les termes entendus à une table." },
    ],
    play: { href: "/blackjack-gratuit", label: "Jouer une première main" },
  },
  {
    title: "Prendre les bonnes décisions",
    text: "C'est l'étape qui change le plus vos résultats. Apprenez le tableau par morceaux, pas d'un coup.",
    links: [
      { href: "/strategie-blackjack", title: "Le tableau de stratégie", desc: "Toutes les décisions, avec PDF à imprimer." },
      { href: "/blog/mains-difficiles-blackjack", title: "Les mains de 12 à 16", desc: "Que faire quand tous les choix semblent mauvais." },
      { href: "/blog/quand-doubler-blackjack", title: "Quand doubler", desc: "Avec 9, 10, 11 et avec un As." },
      { href: "/blog/quand-separer-paires-blackjack", title: "Quand séparer", desc: "Chaque paire, avec ce que rapporte la décision." },
    ],
    play: { href: "/entrainement-blackjack", label: "Faire une série de 20 questions" },
  },
  {
    title: "Connaître ses vraies chances",
    text: "Les chiffres évitent les mauvaises surprises et les méthodes miracles.",
    links: [
      { href: "/blog/probabilites-blackjack-guide", title: "Les probabilités", desc: "Risque de sauter, résultats du croupier." },
      { href: "/blog/martingale-blackjack", title: "La martingale", desc: "Le résultat de 60 000 séances simulées." },
      { href: "/blackjack-side-bets", title: "Les side bets", desc: "21+3 et paire parfaite : le coût réel." },
      { href: "/blog/comptage-cartes-guide", title: "Le comptage de cartes", desc: "Le principe et ses limites." },
    ],
    play: { href: "/calculateur-blackjack", label: "Calculer une main" },
  },
  {
    title: "Jouer en vrai",
    text: "Au casino, le jeu est le même. Ce sont les usages qui surprennent.",
    links: [
      { href: "/blackjack-casino", title: "Première fois au casino", desc: "Pièce d'identité, jetons, gestes et mises." },
      { href: "/blackjack-paris", title: "Blackjack à Paris", desc: "Les clubs de jeux et leurs mises minimales." },
      { href: "/blog/choisir-table-blackjack", title: "Choisir sa table", desc: "Les règles à regarder avant de s'asseoir." },
      { href: "/croupier-blackjack", title: "Le croupier", desc: "Son rôle, ses gestes, son métier." },
    ],
    play: { href: "/blackjack-multi-mains", label: "S'exercer sur trois mains" },
  },
  {
    title: "Varier les plaisirs",
    text: "Une fois les bases acquises, changez de règles ou de compagnie.",
    links: [
      { href: "/blackjack-entre-amis", title: "Jouer entre amis", desc: "En ligne ou à la maison, sans argent." },
      { href: "/blackjack-variantes", title: "Les variantes", desc: "Switch, Double Exposure, Spanish 21, Free Bet." },
      { href: "/materiel-blackjack", title: "Le matériel", desc: "Tapis, cartes, sabot et jetons pour la maison." },
      { href: "/blog/las-vegas-21-histoire-vraie", title: "Las Vegas 21", desc: "La vraie histoire derrière le film." },
      { href: "/video-poker-gratuit", title: "Vidéo poker gratuit", desc: "Un autre jeu où vos choix comptent." },
      { href: "/punto-banco", title: "Punto banco", desc: "Les règles du baccara, sans décision à prendre." },
    ],
    play: { href: "/#jouer", label: "Relever le défi du jour" },
  },
];

const faq = [
  { question: "Combien de temps faut-il pour apprendre le blackjack ?", answer: "Les règles s'apprennent en quelques minutes. Le tableau de stratégie demande plus de pratique : travaillez une partie à la fois, d'abord les mains dures, puis les mains avec un As, puis les paires." },
  { question: "Par quoi commencer ?", answer: "Par une partie gratuite avec le conseiller activé. Vous verrez vite quelles situations vous posent problème, et vous saurez quelle page lire." },
  { question: "Peut-on gagner régulièrement au blackjack ?", answer: "Non. Même en jouant parfaitement, vous perdez en moyenne environ 0,5 % de vos mises. Ce guide sert à mieux jouer, pas à gagner de l'argent." },
];

export default function GuideBlackjackPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-10">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Guide du blackjack" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Guide du blackjack : apprendre à jouer, étape par étape</h1>
      <p className="text-lg text-text leading-relaxed mb-8 max-w-3xl">
        Cinq étapes, de la première carte à la soirée au casino. Lisez une page, puis essayez tout de suite : chaque étape a son exercice gratuit.
      </p>
      <GameCta title="Envie de commencer par jouer ?" text="Ouvrez la table, gardez le conseiller activé et revenez ici quand une main vous fait hésiter." />

      <ol className="space-y-12 mt-10">
        {steps.map((step, i) => (
          <li key={step.title}>
            <h2 className="text-2xl font-bold mb-1">
              <span className="text-accent-dark tabular-nums">{i + 1}.</span> {step.title}
            </h2>
            <p className="text-text-light mb-4 max-w-3xl">{step.text}</p>
            <ul className="grid sm:grid-cols-2 gap-3">
              {step.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block h-full bg-white border border-gray-200 rounded-lg px-4 py-3 hover:border-accent transition-colors">
                    <span className="block font-bold text-primary">{link.title}</span>
                    <span className="block text-sm text-text-light">{link.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={step.play.href} className="inline-block mt-4 border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-2.5 rounded-lg transition-colors">
              {step.play.label}
            </Link>
          </li>
        ))}
      </ol>

      <div className="max-w-3xl">
        <FAQSchema items={faq} />
      </div>
    </div>
  );
}
