import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";
import GameCta from "@/components/GameCta";

export const metadata: Metadata = {
  title: "Jouer au Blackjack au Casino : Mises, Gestes et Première Fois",
  description:
    "Première fois à une table de black jack ? Pièce d'identité, achat des jetons, mise minimale, gestes à connaître et déroulement dans un casino français.",
  alternates: { canonical: "/blackjack-casino" },
};

const faq = [
  { question: "Quelle est la mise minimale au blackjack dans un casino ?", answer: "Elle dépend de la table. Le casino d'Annecy affiche par exemple des tables à partir de 5 € et de 20 €. Le minimum est indiqué sur la table." },
  { question: "Faut-il une pièce d'identité ?", answer: "Oui. Le casino doit contrôler l'âge de toute personne qui entre dans les salles de jeux. Les mineurs n'y ont pas accès, même accompagnés." },
  { question: "Peut-on consulter un tableau de stratégie à la table ?", answer: "Demandez au croupier ou au personnel : chaque établissement fixe ses usages. Le téléphone est en général à éviter à une table de jeu." },
  { question: "Peut-on miser sans être assis ?", answer: "Oui, le règlement français permet aux joueurs debout de miser derrière la main d'un joueur assis, avec son accord. C'est lui qui prend les décisions." },
];

export default function BlackjackCasinoPage() {
  return (
    <ArticlePage
      crumb="Au casino"
      parent={{ label: "Guide du blackjack", href: "/guide-blackjack" }}
      title="Jouer au blackjack au casino : la première fois"
      answer={<p>Venez avec une pièce d&apos;identité, choisissez une table dont vous pouvez perdre vingt fois la mise minimale, posez vos billets entre deux mains et indiquez vos choix par gestes. Le croupier s&apos;occupe du reste.</p>}
      faq={faq}
      related={[
        { href: "/blackjack-paris", label: "Où jouer au blackjack à Paris" },
        { href: "/regles-blackjack", label: "Règles officielles en France" },
        { href: "/croupier-blackjack", label: "Le rôle du croupier" },
        { href: "/blog/choisir-table-blackjack", label: "Choisir sa table" },
      ]}
      sources={[
        { href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15815", label: "Service Public, entrée dans un casino" },
        { href: "https://bdoc.ofdt.fr/doc_num.php?explnum_id=12029", label: "Arrêté du 14 mai 2007, articles 55-4 et 55-5 (Journal officiel du 17 mai 2007)" },
        { href: "https://www.casino-annecy.com/black-jack-1169", label: "Casino d'Annecy, black jack" },
      ]}
    >
      <Section title="Avant de vous asseoir">
        <List
          items={[
            <><strong className="text-text">Pièce d&apos;identité.</strong> Pour un Français, une carte d&apos;identité ou un passeport expirés depuis moins de cinq ans sont acceptés selon Service Public. Certains établissements sont plus stricts : renseignez-vous.</>,
            <><strong className="text-text">Budget.</strong> Fixez la somme que vous acceptez de perdre et ne retirez rien de plus sur place.</>,
            <><strong className="text-text">Mise affichée.</strong> Le minimum et le maximum figurent sur la table. En France, le maximum va de 50 à 200 fois le minimum.</>,
            <><strong className="text-text">Observation.</strong> Regardez quelques mains debout. Personne ne vous demandera de jouer.</>,
          ]}
        />
      </Section>
      <Section title="Le déroulement à la table">
        <List
          ordered
          items={[
            "Attendez la fin de la main en cours pour vous asseoir. Une table compte sept places au maximum.",
            "Posez vos billets sur le tapis, sans les tendre au croupier. Il les échange contre des jetons.",
            "Placez votre mise dans la case devant vous avant la distribution, puis n'y touchez plus.",
            "Les cartes sont distribuées faces visibles. Laissez-les sur la table.",
            "Indiquez votre décision quand vient votre tour, puis attendez que le croupier règle les mises.",
          ]}
        />
      </Section>
      <GameCta title="Répétez la scène avant d'y aller" text="Notre table utilise les règles des casinos français : six jeux, pas de carte cachée, croupier qui reste sur 17." />
      <Section title="Les gestes à connaître">
        <DataTable
          head={["Décision", "Geste habituel"]}
          rows={[
            ["Tirer", "Tapoter la table du doigt"],
            ["Rester", "Balayer l'air, main à plat au-dessus des cartes"],
            ["Doubler", "Poser une seconde mise à côté de la première, en le disant"],
            ["Séparer", "Poser une seconde mise, en disant « je sépare »"],
          ]}
        />
        <p>Si vous hésitez, dites votre choix à voix haute. Le croupier a l&apos;habitude des débutants.</p>
      </Section>
      <Section title="Ce qui distingue une table française">
        <List
          items={[
            "Le croupier ne prend qu'une carte au départ. S'il découvre ensuite un blackjack, les mises ajoutées en doublant sont perdues aussi.",
            "Il s'arrête à 17, même avec un As compté 11.",
            "Le blackjack est payé 3 pour 2.",
            "L'abandon n'existe que si le casino l'a prévu dans son règlement.",
          ]}
        />
        <p>Prenez donc l&apos;onglet « règles françaises » du <Link href="/strategie-blackjack" className="text-primary underline">tableau de stratégie</Link>.</p>
      </Section>
      <Section title="Blackjack électronique ou vraie table ?">
        <p>
          Des casinos proposent aussi le black jack électronique, prévu par la réglementation française : vous misez et jouez sur un écran individuel. C&apos;est plus discret pour débuter. Vérifiez à l&apos;écran le paiement du blackjack et la mise minimale avant de commencer.
        </p>
      </Section>
    </ArticlePage>
  );
}
