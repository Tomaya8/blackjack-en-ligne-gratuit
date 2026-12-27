import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Blackjack en Ligne : Légal en France ? Le Point par Pays",
  description:
    "Blackjack en ligne : ce qui est légal en France, en Belgique, en Suisse et au Québec, la différence entre jeu gratuit et argent réel, et comment vérifier un site.",
  alternates: { canonical: "/blackjack-en-ligne" },
};

const faq = [
  { question: "Le blackjack en ligne est-il légal en France ?", answer: "Pas en argent réel. L'ANJ n'agrée en ligne que les paris sportifs, les paris hippiques et le poker. Les versions gratuites, sans mise ni gain, restent accessibles." },
  { question: "Un casino en ligne peut-il avoir une licence ANJ ?", answer: "Pas pour le blackjack ni pour les autres jeux de casino. Un site qui l'affirme ment." },
  { question: "Le blackjack en ligne est-il truqué ?", answer: "Un site contrôlé par un régulateur doit faire vérifier son tirage. Sans régulateur dans votre pays, vous n'avez aucun recours en cas de litige." },
  { question: "Où jouer au blackjack en ligne sans argent ?", answer: "Sur notre table gratuite, dans le navigateur, sans compte ni téléchargement." },
];

export default function BlackjackEnLignePage() {
  return (
    <ArticlePage
      crumb="Blackjack en ligne"
      title="Blackjack en ligne : ce qui est légal, pays par pays"
      answer={<p>En France, le blackjack en ligne en argent réel n&apos;est pas autorisé. Il l&apos;est en Suisse et en Belgique chez les opérateurs titulaires d&apos;une licence. Jouer gratuitement, sans mise ni gain, est possible partout.</p>}
      tool={
        <Link href="/blackjack-gratuit" className="inline-block bg-accent hover:bg-accent-dark text-card-black font-bold px-5 py-3 rounded-lg transition-colors mb-10">
          Jouer gratuitement, sans inscription
        </Link>
      }
      faq={faq}
      related={[
        { href: "/blackjack-gratuit", label: "Table de blackjack gratuite" },
        { href: "/regles-blackjack", label: "Règles du blackjack" },
        { href: "/blackjack-live", label: "Blackjack avec croupier en direct" },
        { href: "/strategie-blackjack", label: "Tableau de stratégie" },
      ]}
      sources={[
        { href: "https://anj.fr/", label: "Autorité nationale des jeux (France)" },
        { href: "https://www.esbk.admin.ch/fr/maisons-de-jeu-en-ligne", label: "Commission fédérale des maisons de jeu (Suisse)" },
        { href: "https://data.gamingcommission.be/licenses/APLUS/latest/table.html?lang=fr", label: "Commission des jeux de hasard, licences A+ (Belgique)" },
      ]}
    >
      <Section title="La situation par pays">
        <DataTable
          head={["Pays", "Argent réel en ligne", "Comment vérifier"]}
          rows={[
            [<Link key="fr" href="/blackjack-france" className="text-primary underline">France</Link>, "Non autorisé", "Liste des opérateurs agréés de l'ANJ : aucun casino"],
            [<Link key="be" href="/blackjack-belgique" className="text-primary underline">Belgique</Link>, "Autorisé avec une licence A+", "Liste publique de la Commission des jeux de hasard"],
            [<Link key="ch" href="/blackjack-suisse" className="text-primary underline">Suisse</Link>, "Autorisé pour les casinos suisses concessionnés", "Carte publiée par la CFMJ"],
            [<Link key="qc" href="/blackjack-quebec" className="text-primary underline">Québec</Link>, "Autorisé sur le site de Loto-Québec", "Site de Loto-Québec"],
          ]}
        />
      </Section>
      <Section title="Gratuit ou argent réel : ce qui change">
        <DataTable
          head={["", "Gratuit", "Argent réel"]}
          rows={[
            ["Risque de perte", "Aucun", "Oui"],
            ["Compte et pièce d'identité", "Non sur ce site", "Oui chez un opérateur autorisé"],
            ["Règles et stratégie", "Les mêmes si la table suit les mêmes règles", "Selon la table"],
            ["Avantage du casino", "Sans conséquence", "Environ 0,5 % des mises, en jouant parfaitement"],
          ]}
        />
      </Section>
      <Section title="Vérifier un site en trois étapes">
        <List
          ordered
          items={[
            "Cherchez le nom exact du site dans la liste du régulateur de votre pays, pas seulement un logo en bas de page.",
            "Lisez les règles de la table : blackjack payé 3 pour 2, et non 6 pour 5.",
            "Fixez votre limite de dépôt avant de commencer.",
          ]}
        />
        <p>Le blackjack reste un jeu où le casino a l&apos;avantage. Si le jeu vous pose problème, notre page <Link href="/jeu-responsable" className="text-primary underline">jeu responsable</Link> donne les contacts d&apos;aide.</p>
      </Section>
      <Section title="Commencer sans risque">
        <p>
          Apprenez d&apos;abord les <Link href="/regles-blackjack" className="text-primary underline">règles</Link>, puis jouez quelques parties avec le conseiller activé.
          Quand vous hésitez moins, passez à l&apos;<Link href="/entrainement-blackjack" className="text-primary underline">entraînement</Link>{" "}: vingt mains, une correction après chacune.
        </p>
      </Section>
    </ArticlePage>
  );
}
