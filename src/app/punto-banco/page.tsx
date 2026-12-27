import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Punto Banco : Règles, Tirage de la 3e Carte et Chances",
  description:
    "Règles du punto banco (baccara) : valeur des cartes, tableau de la troisième carte, gains, Big 6 et avantage du casino calculé sur 40 millions de coups.",
  alternates: { canonical: "/punto-banco" },
};

const faq = [
  { question: "Quelle est la différence entre punto banco et baccara ?", answer: "Le punto banco est la forme la plus jouée du baccara. Les joueurs parient sur une main, et les cartes sont tirées selon des règles fixes." },
  { question: "Sur quoi miser au punto banco ?", answer: "La banque est le pari qui coûte le moins : environ 1,06 % de la mise avec une commission de 5 %. L'égalité est à éviter : 14,4 %." },
  { question: "Existe-t-il une stratégie au punto banco ?", answer: "Non. Une fois la mise posée, vous ne décidez plus rien. Les séries passées ne prédisent pas le coup suivant." },
];

export default function PuntoBancoPage() {
  return (
    <ArticlePage
      crumb="Punto banco"
      title="Punto banco : les règles et les vraies chances"
      answer={<p>Vous pariez sur la main du joueur (punto), celle de la banque (banco) ou l&apos;égalité. La main la plus proche de 9 gagne. Les cartes sont tirées selon des règles fixes : vous n&apos;avez aucune décision à prendre.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-gratuit", label: "Blackjack gratuit" },
        { href: "/video-poker-gratuit", label: "Vidéo poker gratuit" },
        { href: "/blackjack-paris", label: "Les clubs de jeux à Paris" },
        { href: "/blog/blackjack-vs-autres-jeux", label: "Le blackjack face aux autres jeux" },
      ]}
      sources={[
        { href: "https://wizardofodds.com/games/baccarat/basics/", label: "Wizard of Odds (en anglais), règles et avantage du casino" },
        { href: "https://www.clubpierrecharron.com/les-grands-jeux/punto-banco", label: "Club Pierre Charron, Punto Banco Big 6" },
      ]}
    >
      <Section title="La valeur des cartes">
        <List
          items={[
            "L'As vaut 1, les cartes de 2 à 9 leur chiffre.",
            "Les 10, valets, dames et rois valent 0.",
            "On ne garde que le chiffre des unités : 7 et 8 font 15, donc 5.",
          ]}
        />
      </Section>
      <Section title="Le déroulement">
        <p>Le punto et le banco reçoivent deux cartes chacun. Si l&apos;un des deux a 8 ou 9, c&apos;est un « naturel » et le coup s&apos;arrête. Sinon, une troisième carte peut être tirée, d&apos;abord pour le punto, puis pour le banco.</p>
        <p>Le punto tire avec 0 à 5 et reste avec 6 ou 7. Si le punto ne tire pas, le banco suit la même règle. Si le punto a tiré, le banco applique ce tableau :</p>
        <DataTable
          head={["Total du banco", "Il tire si la 3e carte du punto est"]}
          rows={[
            ["0, 1 ou 2", "N'importe laquelle"],
            ["3", "Tout sauf un 8"],
            ["4", "2 à 7"],
            ["5", "4 à 7"],
            ["6", "6 ou 7"],
            ["7", "Il reste"],
          ]}
        />
        <p>Le croupier connaît ce tableau par cœur. Vous n&apos;avez pas besoin de l&apos;apprendre pour jouer.</p>
      </Section>
      <Section title="Gains et chances">
        <p>Nous avons simulé 40 millions de coups avec un sabot de huit jeux. Les résultats confirment les valeurs publiées par Wizard of Odds.</p>
        <DataTable
          head={["Pari", "Gagne", "Paiement", "Coût moyen pour 100 € misés"]}
          rows={[
            ["Banco, avec commission", "45,9 %", "1 pour 1 moins 5 %", "1,06 €"],
            ["Punto", "44,6 %", "1 pour 1", "1,24 €"],
            ["Banco, version Big 6", "45,9 %", "1 pour 1, moitié si le banco gagne avec 6", "1,45 €"],
            ["Égalité", "9,5 %", "8 pour 1", "14,40 €"],
          ]}
        />
        <p>En cas d&apos;égalité, les mises sur punto et banco sont rendues. Dans la version Big 6, proposée par exemple au Club Pierre Charron à Paris, il n&apos;y a plus de commission, mais le banco coûte un peu plus cher : le punto devient alors le meilleur pari.</p>
      </Section>
      <Section title="Les séries ne servent à rien">
        <p>Les tables affichent souvent l&apos;historique des coups. Il est tentant d&apos;y chercher une tendance. Or les règles de tirage ne tiennent aucun compte du passé, et cinq banco de suite ne changent presque rien aux chances du sixième.</p>
        <p>Doubler ses mises après une perte ne fonctionne pas mieux qu&apos;ailleurs : voyez notre test de la <Link href="/blog/martingale-blackjack" className="text-primary underline">martingale</Link>.</p>
      </Section>
      <GameCta title="Préférez-vous décider ?" text="Au blackjack, vos choix changent le résultat. Bien joué, il coûte environ 0,5 % des mises, moins que le punto banco." />
    </ArticlePage>
  );
}
