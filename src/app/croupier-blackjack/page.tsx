import type { Metadata } from "next";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Croupier de Casino : Salaire, Formation et Rôle au Blackjack",
  description:
    "Croupier de casino : salaire de départ au Smic plus pourboires, conditions d'accès, formation CQP et gestes précis à la table de black jack.",
  alternates: { canonical: "/croupier-blackjack" },
};

const faq = [
  { question: "Quel est le salaire d'un croupier ?", answer: "D'après le CIDJ, un débutant gagne le Smic brut mensuel, auquel s'ajoutent les pourboires. Leur montant dépend beaucoup du casino et de la fréquentation." },
  { question: "Faut-il un diplôme pour devenir croupier ?", answer: "Aucun diplôme n'est imposé, mais le CQP croupier est recommandé. Il faut en revanche un agrément du ministère de l'Intérieur." },
  { question: "Le croupier peut-il décider de tirer une carte ?", answer: "Non. À 16 ou moins, il doit tirer. À 17 ou plus, il doit rester. Il ne prend aucune décision." },
];

export default function CroupierPage() {
  return (
    <ArticlePage
      crumb="Croupier"
      title="Croupier de casino : salaire, formation et rôle au blackjack"
      answer={<p>Un croupier débute au Smic, plus les pourboires. Il doit être majeur et agréé par le ministère de l&apos;Intérieur. À la table de blackjack, il applique des règles fixes et ne prend aucune décision de jeu.</p>}
      faq={faq}
      related={[
        { href: "/regles-blackjack", label: "Règles du blackjack" },
        { href: "/calculateur-blackjack", label: "Quand le croupier saute-t-il ?" },
        { href: "/jeu-21-cartes", label: "Tenir la banque entre amis" },
        { href: "/blackjack-paris", label: "Où jouer au blackjack à Paris" },
        { href: "/blackjack-live", label: "Le blackjack avec croupier en direct" },
      ]}
      sources={[
        { href: "https://www.cidj.com/metiers/croupier-croupiere", label: "CIDJ, fiche métier croupier" },
        { href: "https://bdoc.ofdt.fr/doc_num.php?explnum_id=12029", label: "Arrêté du 14 mai 2007, article 55-4 (Journal officiel du 17 mai 2007)" },
      ]}
    >
      <Section title="Le métier en bref">
        <DataTable
          head={["Point", "Ce qu'il faut savoir"]}
          rows={[
            ["Salaire de départ", "Smic brut mensuel et pourboires"],
            ["Conditions", "Être majeur, de nationalité française ou d'un pays de l'Union européenne"],
            ["Autorisation", "Agrément de jeu délivré par le ministère de l'Intérieur"],
            ["Formation conseillée", "CQP croupier, proposé par des écoles spécialisées"],
            ["Horaires", "Soir, nuit et week-end, avec 15 minutes de pause par heure"],
          ]}
        />
        <p>Pour évoluer vers l&apos;encadrement, il existe aussi une licence professionnelle des métiers du casino, accessible en alternance, en formation continue ou par validation des acquis.</p>
      </Section>
      <Section title="Ce que fait le croupier à la table de blackjack">
        <List
          ordered
          items={[
            "Il mélange six jeux, fait couper un joueur et place une carte rouge qui annoncera la fin du sabot.",
            "Il brûle les cinq premières cartes.",
            "Il distribue une carte à chaque main, une pour lui, puis une seconde à chaque main. Toutes les cartes sont visibles.",
            "Il propose l'assurance s'il a un As.",
            "Il sert les joueurs l'un après l'autre et ramasse aussitôt les mains qui dépassent 21.",
            "Il tire pour lui jusqu'à 17 au moins, puis paie et ramasse de droite à gauche.",
          ]}
        />
        <p>Une table compte sept places assises au maximum. Des joueurs debout peuvent miser sur la main d&apos;un joueur assis, avec son accord.</p>
      </Section>
      <Section title="Les règles que le croupier ne peut pas changer">
        <p>À 16 ou moins, il est tenu de tirer. À 17 ou plus, il est obligé de rester. S&apos;il a un As, il doit le compter 11 dès que cela lui donne 17 ou plus : dans un casino français, il reste donc aussi sur As et 6.</p>
      </Section>
    </ArticlePage>
  );
}
