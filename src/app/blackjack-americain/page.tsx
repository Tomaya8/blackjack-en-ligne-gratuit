import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import StrategyChart from "@/components/StrategyChart";

export const metadata: Metadata = {
  title: "Tableau Blackjack Américain : Stratégie et Règles (PDF)",
  description:
    "Tableau blackjack américain complet : carte cachée, croupier qui tire sur 17 souple, abandon. À consulter en ligne ou en PDF, avec les règles expliquées.",
  alternates: { canonical: "/blackjack-americain" },
};

const faq = [
  { question: "Qu'est-ce que la carte cachée au blackjack ?", answer: "C'est la seconde carte du croupier, posée face contre table dès la distribution. Si sa carte visible est un As ou un 10, il vérifie tout de suite s'il a un blackjack." },
  { question: "Que veulent dire H17 et S17 ?", answer: "H17 signifie que le croupier tire sur 17 souple, S17 qu'il y reste. S17 est plus favorable au joueur." },
  { question: "Pourquoi éviter les tables 6:5 ?", answer: "Un blackjack de 10 $ n'y rapporte que 12 $ au lieu de 15 $. L'avantage du casino augmente d'environ 1,4 point." },
];

export default function BlackjackAmericainPage() {
  return (
    <ArticlePage
      crumb="Blackjack américain"
      title="Tableau blackjack américain : la stratégie avec carte cachée"
      answer={<p>Ce tableau s&apos;applique aux tables de Las Vegas à 6 ou 8 jeux où le croupier a une carte cachée et tire sur 17 souple. On y double toujours avec 11, même contre un As.</p>}
      tool={
        <div className="max-w-3xl mb-10">
          <StrategyChart rules="us" />
          <div className="flex flex-wrap gap-3">
            <a href="/tableau-blackjack-americain.pdf" download className="bg-accent hover:bg-accent-dark text-card-black font-bold px-5 py-3 rounded-lg transition-colors">
              Télécharger le tableau BJ américain (PDF)
            </a>
            <Link href="/entrainement-blackjack" className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-lg transition-colors">
              S&apos;entraîner avec ce tableau
            </Link>
          </div>
        </div>
      }
      faq={faq}
      related={[
        { href: "/blackjack-europeen", label: "Tableau blackjack européen" },
        { href: "/blackjack-variantes", label: "Toutes les variantes comparées" },
        { href: "/strategie-blackjack", label: "Les trois tableaux côte à côte" },
        { href: "/blackjack-gratuit", label: "Jouer avec les règles américaines" },
        { href: "/blog/las-vegas-21-histoire-vraie", label: "Las Vegas 21 : la vraie histoire" },
      ]}
    >
      <Section title="Ce qui change quand le croupier tire sur 17 souple">
        <DataTable
          head={["Votre main", "Croupier", "Il tire (H17)", "Il reste (S17)"]}
          rows={[
            ["11", "As", "Doubler", "Tirer"],
            ["15", "As", "Abandonner, sinon tirer", "Tirer"],
            ["17", "As", "Abandonner, sinon rester", "Rester"],
            ["As-7", "2", "Doubler, sinon rester", "Rester"],
            ["As-8", "6", "Doubler, sinon rester", "Rester"],
          ]}
        />
        <p>La règle est imprimée sur le tapis : « Dealer must hit soft 17 » ou « Dealer must stand on all 17s ».</p>
      </Section>
      <Section title="Les règles du blackjack américain">
        <List
          ordered
          items={[
            "Chaque joueur reçoit deux cartes. Le croupier aussi, dont une face cachée.",
            "Si sa carte visible est un As, il propose l'assurance. Refusez-la.",
            "Avec un As ou un 10 visible, il vérifie s'il a un blackjack. Si oui, la main s'arrête et vous ne perdez que la mise de départ.",
            "Sinon, vous jouez : tirer, rester, doubler, séparer ou abandonner si la table le permet.",
            "Le croupier retourne sa carte et tire selon la règle de la table.",
          ]}
        />
      </Section>
      <Section title="Choisir une bonne table">
        <List
          items={[
            <><strong className="text-text">Blackjack payé 3:2.</strong> C&apos;est le critère le plus important. Laissez les tables 6:5.</>,
            <><strong className="text-text">Croupier qui reste sur 17 souple.</strong> Environ 0,2 point de moins pour le casino.</>,
            <><strong className="text-text">Double après séparation et abandon.</strong> Deux petits avantages de plus pour vous.</>,
          ]}
        />
        <p>Le guide <Link href="/blog/choisir-table-blackjack" className="text-primary underline">choisir sa table de blackjack</Link> donne plus de détails.</p>
      </Section>
    </ArticlePage>
  );
}
