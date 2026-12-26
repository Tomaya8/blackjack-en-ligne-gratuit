import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import TableOfContents from "@/components/TableOfContents";
import FAQSchema from "@/components/FAQSchema";
import GameSchema from "@/components/GameSchema";
import BlackjackGame from "@/components/BlackjackGame";
import { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Blackjack Gratuit : Jouez Sans Argent et Sans Inscription",
  description:
    "Jouez au black jack gratuit sur cette page, sans argent, sans inscription et sans téléchargement. Règles françaises ou américaines, conseils et défi du jour.",
  alternates: { canonical: "/blackjack-gratuit" },
};

const toc = [
  { id: "sans-argent", label: "Blackjack en ligne sans argent" },
  { id: "defi", label: "Le défi du jour" },
  { id: "table", label: "Plusieurs mains et paris annexes" },
  { id: "regles-table", label: "Règles de la table" },
  { id: "demo-vs-reel", label: "Jeu gratuit et argent réel" },
  { id: "progresser", label: "Comment progresser" },
  { id: "faq", label: "Questions fréquentes" },
];

const faq = [
  { question: "Faut-il s'inscrire pour jouer au blackjack gratuit ?", answer: "Non. Le jeu fonctionne directement dans le navigateur, sur ordinateur et sur mobile, sans compte ni téléchargement." },
  { question: "Peut-on gagner de l'argent ?", answer: "Non. Les jetons sont fictifs : ils ne s'achètent pas et ne s'échangent pas." },
  { question: "Les cartes sont-elles tirées au hasard ?", answer: "Oui. Six jeux de 52 cartes sont mélangés au hasard. Dans le défi du jour, tous les joueurs reçoivent le même sabot, tiré une fois par jour." },
  { question: "Que se passe-t-il quand je n'ai plus de jetons ?", answer: "Vous pouvez recommencer avec un nouveau capital, sans rien payer." },
];

export default function BlackjackGratuitPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-5 md:py-8">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Blackjack gratuit" }]} />

      <h1 className="text-2xl md:text-4xl font-bold mb-2 md:mb-3">
          Blackjack gratuit : jouez en ligne sans inscription
        </h1>

        <p className="md:text-lg text-text-light mb-4 md:mb-6 max-w-3xl">
          Misez des jetons fictifs et jouez ici, sans argent, sans inscription et sans téléchargement.
        </p>

      <BlackjackGame />
      <GameSchema
        name="Blackjack gratuit"
        url="/blackjack-gratuit"
        description="Jeu de blackjack gratuit avec des jetons fictifs : une à trois mains, règles françaises ou américaines, conseils de stratégie, statistiques et défi du jour."
      />

      <article className="max-w-3xl">
        <TableOfContents items={toc} />

        <Section id="sans-argent" title="Blackjack en ligne sans argent">
          <p>
            Aucun dépôt, aucune carte bancaire, aucun gain : vous jouez avec de l&apos;argent fictif, 1 000 jetons au départ. Votre solde et vos
            statistiques restent dans votre navigateur. Le bouton « Plein écran » agrandit la table, sur ordinateur comme sur téléphone.
          </p>
          <p>
            C&apos;est aussi la seule façon légale de jouer au blackjack en ligne en France, où les jeux de casino en argent réel ne
            sont pas autorisés sur internet. Le détail est dans notre page{" "}
            <Link href="/blackjack-france" className="text-primary underline">blackjack en France</Link>.
          </p>
          <p>
            Vous cherchez une autre table ? Nous avons comparé les{" "}
            <Link href="/blackjack-demo" className="text-primary underline">blackjacks en démo sans compte</Link> et les{" "}
            <Link href="/application-blackjack" className="text-primary underline">applications de blackjack</Link>.
          </p>
        </Section>

        <Section id="defi" title="Le défi du jour">
          <p>
            Dix mains et le même sabot pour tout le monde. Seul votre premier résultat du jour compte. Un nouveau défi commence chaque jour à minuit,
            heure de Paris. À la fin, vous pouvez partager votre résultat et comparer avec vos amis. Combien miser ? Nous avons{" "}
            <Link href="/blog/defi-blackjack-strategie" className="text-primary underline">calculé les chances selon la mise</Link>.
          </p>
        </Section>

        <Section id="table" title="Plusieurs mains et paris annexes">
          <List
            items={[
              <>Misez sur un, deux ou trois emplacements. Vous les jouez l&apos;un après l&apos;autre contre le même croupier : c&apos;est le <Link href="/blackjack-multi-mains" className="text-primary underline">blackjack multi-mains</Link>.</>,
              <>Activez les paris annexes Paire et 21+3 pour voir ce qu&apos;ils coûtent vraiment. Les gains suivent les barèmes de notre page <Link href="/blackjack-side-bets" className="text-primary underline">side bets</Link>.</>,
              "Ouvrez le tableau de stratégie pendant la main : la case qui vous concerne est entourée.",
              "Suivez votre précision, vos gains et vos trophées dans les statistiques. Une partie interrompue reprend où vous l'avez laissée.",
            ]}
          />
        </Section>

        <Section id="regles-table" title="Règles de la table">
          <DataTable
            head={["Règle", "Françaises", "Américaines"]}
            rows={[
              ["Nombre de jeux", "6", "6"],
              ["Carte cachée du croupier", "Non", "Oui"],
              ["17 souple", "Le croupier reste", "Le croupier tire"],
              ["Abandon", "Non", "Oui"],
              ["Blackjack payé", "3 pour 2", "3 pour 2"],
              ["Séparation", "Jusqu'à 4 mains par emplacement", "Jusqu'à 4 mains par emplacement"],
              ["Emplacements", "1 à 3", "1 à 3"],
              ["Paris annexes", "Paire et 21+3, au choix", "Paire et 21+3, au choix"],
            ]}
          />
          <p>
            Vous débutez ? Lisez d&apos;abord les <Link href="/regles-blackjack" className="text-primary underline">règles du blackjack</Link>, puis gardez
            le <Link href="/strategie-blackjack" className="text-primary underline">tableau de stratégie</Link>{" "}ouvert à côté du jeu.
          </p>
        </Section>

        <Section id="demo-vs-reel" title="Jeu gratuit et argent réel">
          <DataTable
            head={["", "Jeu gratuit", "Argent réel"]}
            rows={[
              ["Risque de perte", "Aucun", "Oui"],
              ["Gain", "Aucun", "Possible, mais négatif en moyenne"],
              ["Inscription", "Non", "Oui"],
              ["Pression", "Faible", "Forte, elle pousse à l'erreur"],
            ]}
          />
          <p>Une bonne série avec des jetons fictifs n&apos;annonce rien : le casino garde l&apos;avantage, même contre un joueur parfait.</p>
        </Section>

        <Section id="progresser" title="Comment progresser">
          <p>Le <Link href="/guide-blackjack" className="text-primary underline">guide du blackjack</Link> reprend tout dans l&apos;ordre. En bref :</p>
          <List
            ordered
            items={[
              "Jouez vingt mains avec le conseiller activé et regardez quelles situations vous trompent.",
              <>Travaillez-les dans l&apos;<Link href="/entrainement-blackjack" className="text-primary underline">entraînement</Link>, qui ne pose que des décisions.</>,
              "Désactivez le conseiller et visez 95 % de décisions justes.",
              "Changez de règles : quelques cases du tableau ne sont plus les mêmes.",
            ]}
          />
        </Section>

        <section id="faq">
          <FAQSchema items={faq} />
        </section>
      </article>
    </div>
  );
}
