import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Blackjack en Ligne en Suisse : Casinos Autorisés et Barrière",
  description:
    "Blackjack en ligne en Suisse : les 10 casinos avec une plateforme autorisée, la situation des casinos Barrière, l'âge minimum et les sites bloqués.",
  alternates: { canonical: "/blackjack-suisse" },
};

const faq = [
  { question: "Le blackjack en ligne est-il légal en Suisse ?", answer: "Oui, depuis le 1er janvier 2019, sur les plateformes des maisons de jeu suisses autorisées à étendre leur concession au jeu en ligne." },
  { question: "Peut-on jouer au blackjack en ligne avec un casino Barrière en Suisse ?", answer: "Les casinos Barrière de Montreux et de Fribourg ne figurent pas sur la carte officielle des maisons de jeu avec une offre en ligne, consultée en décembre 2026." },
  { question: "Risque-t-on une sanction sur un site étranger ?", answer: "Selon la CFMJ, le joueur n'est pas punissable. En revanche, le site peut être bloqué et vous n'avez pas la protection prévue par la loi suisse." },
  { question: "Quel âge faut-il avoir ?", answer: "18 ans, et il faut résider en Suisse pour ouvrir un compte." },
];

export default function BlackjackSuissePage() {
  return (
    <ArticlePage
      crumb="Blackjack Suisse"
      title="Blackjack en ligne en Suisse : les casinos autorisés"
      answer={<p>Le blackjack en ligne est légal en Suisse, mais seulement sur les plateformes des casinos suisses autorisés. La carte officielle en compte dix. Les casinos Barrière de Montreux et de Fribourg n&apos;y figurent pas.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-gratuit", label: "Jouer au blackjack sans argent" },
        { href: "/blackjack-europeen", label: "Tableau blackjack européen" },
        { href: "/regles-blackjack", label: "Règles du blackjack" },
        { href: "/jeu-responsable", label: "Jeu responsable" },
      ]}
      sources={[{ href: "https://www.esbk.admin.ch/fr/maisons-de-jeu-en-ligne", label: "Commission fédérale des maisons de jeu (CFMJ), maisons de jeu en ligne" }]}
    >
      <Section title="Les 10 maisons de jeu avec une offre en ligne">
        <p>Liste établie d&apos;après la carte de la Commission fédérale des maisons de jeu, consultée en décembre 2026.</p>
        <DataTable
          head={["Concession", "Maisons de jeu"]}
          rows={[
            ["A", "Baden, Berne, Lucerne, Lugano, Pfäffikon"],
            ["B", "Davos, Interlaken, Locarno, Mendrisio, Meyrin"],
          ]}
        />
        <p>En Suisse romande, le casino de Meyrin, près de Genève, est donc le seul de cette liste. Les offres changent : vérifiez la carte officielle, liée en bas de page, avant d&apos;ouvrir un compte.</p>
      </Section>
      <Section id="barriere" title="Et les casinos Barrière ?">
        <p>
          Barrière exploite des casinos à Montreux et à Fribourg, où l&apos;on peut jouer sur place. Mais aucun des deux n&apos;apparaît sur
          la carte officielle des plateformes en ligne. Si un site utilise ce nom pour proposer du blackjack en argent réel en Suisse, contrôlez d&apos;abord
          qu&apos;il est cité par la CFMJ.
        </p>
      </Section>
      <Section title="Les règles à connaître">
        <List
          items={[
            "La loi fédérale sur les jeux d'argent autorise les casinos en ligne depuis le 1er janvier 2019.",
            "Seule une maison de jeu titulaire d'une concession suisse peut demander cette extension.",
            "Il faut avoir 18 ans et habiter en Suisse.",
            "Les sites étrangers non autorisés sont inscrits sur une liste et bloqués par les fournisseurs d'accès.",
          ]}
        />
      </Section>
      <Section title="Jouer sans argent depuis la Suisse">
        <p>
          Notre <Link href="/blackjack-gratuit" className="text-primary underline">table gratuite</Link>{" "}utilise uniquement des jetons fictifs. Elle
          fonctionne sans compte et permet de choisir entre les règles françaises et américaines.
        </p>
      </Section>
    </ArticlePage>
  );
}
