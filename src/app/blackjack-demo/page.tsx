import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Blackjack Démo : Où Jouer Gratuitement Sans Compte",
  description:
    "Blackjack démo : les sites où jouer sans argent, avec ou sans compte, comparés en décembre 2026. Partouche Online, GameTwist, bloob.io, Board Game Arena.",
  alternates: { canonical: "/blackjack-demo" },
};

const out = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" className="text-primary underline">{label}</a>
);

const faq = [
  { question: "Qu'est-ce qu'un blackjack en démo ?", answer: "Une version du jeu où les mises sont fictives. Vous ne pouvez ni perdre ni gagner d'argent." },
  { question: "Peut-on jouer au blackjack en démo sans compte ?", answer: "Oui, sur notre table et sur celle de Partouche Online, qui propose un bouton « Jouer en démo, sans compte »." },
  { question: "Une démo donne-t-elle les mêmes chances que le vrai jeu ?", answer: "Seulement si les règles sont identiques. Vérifiez le nombre de jeux, le paiement du blackjack et la règle du 17 souple." },
];

export default function BlackjackDemoPage() {
  return (
    <ArticlePage
      crumb="Blackjack démo"
      parent={{ label: "Blackjack gratuit", href: "/blackjack-gratuit" }}
      title="Blackjack démo : où jouer gratuitement"
      answer={<p>Pour jouer tout de suite, sans compte, deux tables conviennent : la nôtre et celle de Partouche Online. Pour jouer avec d&apos;autres personnes, voyez bloob.io ou Board Game Arena.</p>}
      tool={
        <Link href="/blackjack-gratuit" className="inline-block bg-accent hover:bg-accent-dark text-card-black font-bold px-5 py-3 rounded-lg transition-colors mb-10">
          Ouvrir notre table gratuite
        </Link>
      }
      faq={faq}
      related={[
        { href: "/partouche-online", label: "Partouche Online en détail" },
        { href: "/application-blackjack", label: "Applications de blackjack" },
        { href: "/casino-social", label: "Casinos sociaux : ce qui est gratuit" },
        { href: "/entrainement-blackjack", label: "S'entraîner à la stratégie" },
      ]}
    >
      <Section title="Le comparatif">
        <p>Informations relevées sur chaque site le 26 décembre 2026.</p>
        <DataTable
          head={["Site", "Sans compte", "Pour qui"]}
          rows={[
            [<Link key="a" href="/blackjack-gratuit" className="text-primary underline">Notre table</Link>, "Oui", "Apprendre : règles françaises ou américaines, conseil après chaque décision"],
            [out("https://online.partouche.com/jeux-casino-gratuit/blackjack-classic", "Partouche Online"), "Oui, en démo", "Une table aux couleurs d'un groupe de casinos français, 6 jeux"],
            [out("https://bloob.io/fr/blackjack", "bloob.io"), "Oui", "Jouer avec jusqu'à trois amis par lien, ou contre des robots"],
            [out("https://fr.boardgamearena.com/gamepanel?game=blackjack", "Board Game Arena"), "Non précisé", "Tournoi entre joueurs : il faut finir avec plus de jetons que les autres"],
            [out("https://www.gametwist.com/fr/casino/", "GameTwist"), "Non", "Blackjack à plusieurs avec discussion, en monnaie virtuelle"],
          ]}
        />
      </Section>
      <Section title="Quatre points à vérifier avant de jouer">
        <List
          items={[
            <><strong className="text-text">Le paiement du blackjack.</strong> 3 pour 2 est la norme. À 6 pour 5, vous vous entraînez sur un jeu moins favorable.</>,
            <><strong className="text-text">Le 17 souple.</strong> En France, le croupier y reste. Aux États-Unis, il tire souvent.</>,
            <><strong className="text-text">Les achats.</strong> Un site gratuit peut vendre des jetons. Ils ne se revendent pas et ne valent rien ailleurs.</>,
            <><strong className="text-text">Le bouton « argent réel ».</strong> Sur le site d&apos;un casino, la démo est souvent à un clic du jeu payant, qui n&apos;est pas autorisé en ligne en France.</>,
          ]}
        />
      </Section>
      <Section title="Et les démos des casinos en ligne ?">
        <p>
          Des casinos en ligne étrangers proposent aussi des versions de démonstration. Nous ne les listons pas ici : la plupart servent à amener vers le jeu
          en argent réel, et ce jeu n&apos;est légal que dans certains pays. Le point pays par pays est dans <Link href="/blackjack-en-ligne" className="text-primary underline">blackjack en ligne</Link>.
        </p>
      </Section>
    </ArticlePage>
  );
}
