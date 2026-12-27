import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Blackjack en Ligne en Belgique : Licences, Âge et Sites Légaux",
  description:
    "Blackjack en ligne en Belgique : licence A+, liste officielle des sites, âge minimum de 21 ans et bonus interdits. Comment vérifier un site avant de jouer.",
  alternates: { canonical: "/blackjack-belgique" },
};

const faq = [
  { question: "À quel âge peut-on jouer au blackjack en Belgique ?", answer: "À partir de 21 ans, en ligne comme en salle. La limite est passée de 18 à 21 ans pour tous les jeux de hasard, sauf ceux de la Loterie Nationale, en septembre 2024." },
  { question: "Comment savoir si un site de blackjack est légal en Belgique ?", answer: "Cherchez son adresse exacte dans la liste des licences A+ publiée par la Commission des jeux de hasard. Un logo en bas de page ne suffit pas." },
  { question: "Un casino belge peut-il offrir un bonus de bienvenue ?", answer: "La loi votée en 2024 interdit les bonus et cadeaux destinés à attirer ou à retenir des joueurs. Un site qui en propose un doit vous alerter." },
];

export default function BlackjackBelgiquePage() {
  return (
    <ArticlePage
      crumb="Blackjack Belgique"
      title="Blackjack en ligne en Belgique : ce qui est légal"
      answer={<p>Le blackjack en ligne est légal en Belgique, à partir de 21 ans, sur les sites qui ont une licence A+. La Commission des jeux de hasard publie la liste de ces sites. Pour jouer sans argent, aucune licence ni inscription n&apos;est nécessaire.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-gratuit", label: "Jouer au blackjack gratuitement" },
        { href: "/blackjack-europeen", label: "Tableau blackjack européen" },
        { href: "/blackjack-en-ligne", label: "La situation dans les autres pays" },
        { href: "/jeu-responsable", label: "Jeu responsable" },
      ]}
      sources={[
        { href: "https://data.gamingcommission.be/licenses/APLUS/latest/table.html?lang=fr", label: "Commission des jeux de hasard, liste des licences A+" },
        { href: "https://www.vrt.be/vrtnws/fr/2024/01/26/jeux-de-hasard-interdits-avant-21-ans/", label: "VRT NWS, vote de la loi (janvier 2024)" },
      ]}
    >
      <Section title="L'essentiel">
        <DataTable
          head={["Point", "Règle"]}
          rows={[
            ["Autorité", "Commission des jeux de hasard"],
            ["Licence pour un casino en ligne", "A+, réservée aux titulaires d'une licence de casino physique"],
            ["Âge minimum", "21 ans"],
            ["Bonus et cadeaux pour attirer les joueurs", "Interdits"],
          ]}
        />
      </Section>
      <Section title="Vérifier un site en deux minutes">
        <List
          ordered
          items={[
            "Ouvrez la liste des licences A+, liée en bas de cette page.",
            "Comparez l'adresse du site lettre par lettre. Des copies utilisent un nom presque identique.",
            "Si l'adresse n'y figure pas, n'ouvrez pas de compte.",
          ]}
        />
        <p>Lors de notre consultation du 26 décembre 2026, la liste comprenait par exemple casino777.be, napoleoncasino.be et starcasino.be. Nous n&apos;avons aucun lien commercial avec ces sites.</p>
      </Section>
      <GameCta title="Jouer sans licence, sans compte et sans argent" text="Notre table utilise des jetons fictifs. Rien à gagner, rien à perdre, et les conseils sont inclus." />
      <Section title="Quelles règles de blackjack ?">
        <p>
          Elles varient selon la table. Avant de miser, vérifiez trois points : le blackjack payé 3 pour 2, le croupier qui reste sur 17, et la présence ou non d&apos;une carte cachée. Sans carte cachée, prenez le <Link href="/blackjack-europeen" className="text-primary underline">tableau européen</Link>.
        </p>
      </Section>
      <Section title="Besoin d'aide ?">
        <p>La Commission des jeux de hasard indique le numéro gratuit SOS Jeux : 0800 35 777. Elle propose aussi un formulaire pour demander à être exclu des salles et des sites de jeu.</p>
      </Section>
    </ArticlePage>
  );
}
