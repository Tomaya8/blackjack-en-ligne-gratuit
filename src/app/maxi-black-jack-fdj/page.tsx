import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage, { DataTable, List, Section } from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Maxi Black Jack FDJ : Règles, Gains et Chances de Gagner",
  description:
    "Maxi Black Jack de la FDJ : prix du ticket, règles, tableau des lots et jeu digital. 26,6 % de tickets gagnants, dont un quart rembourse seulement la mise.",
  alternates: { canonical: "/maxi-black-jack-fdj" },
};

const faq = [
  { question: "Quel est le prix du Maxi Black Jack ?", answer: "5 euros le ticket, selon le règlement applicable depuis le 29 avril 2024." },
  { question: "Quel est le gain maximum ?", answer: "600 000 euros sur le ticket. Il y a deux lots de ce montant par bloc de 9 millions de tickets, soit une chance sur 4,5 millions." },
  { question: "Le jeu digital est-il obligatoire ?", answer: "Non. Si votre ticket est gagnant, vous pouvez demander le paiement du lot sans jouer la seconde étape." },
  { question: "Peut-on jouer au Maxi Black Jack gratuitement ?", answer: "Le ticket est payant. Pour jouer au blackjack sans argent, vous pouvez utiliser une table gratuite avec des jetons fictifs." },
];

export default function MaxiBlackJackPage() {
  return (
    <ArticlePage
      crumb="Maxi Black Jack FDJ"
      title="Maxi Black Jack de la FDJ : règles, gains et chances de gagner"
      answer={<p>Le Maxi Black Jack est un ticket à gratter à 5 €, avec une étape digitale facultative. D&apos;après le règlement, 26,6 % des tickets sont gagnants et 71 % des mises sont redistribuées à l&apos;étape 1.</p>}
      faq={faq}
      related={[
        { href: "/black-jack-fdj", label: "Black Jack à 2 € : lots et chances" },
        { href: "/blackjack-gratuit", label: "Jouer au vrai blackjack, gratuitement" },
        { href: "/regles-blackjack", label: "Règles du blackjack" },
        { href: "/calculateur-blackjack", label: "Calculateur de probabilités" },
        { href: "/jeu-responsable", label: "Jeu responsable" },
      ]}
      sources={[{ href: "https://cdn-media.fdj.fr/static/contrib/files/pdf/reglement-du-jeu-de-grattage-maxi-blackjack.pdf", label: "Règlement particulier du jeu « Maxi Blackjack », FDJ (applicable au 29 avril 2024)" }]}
    >
      <Section title="Les règles du ticket">
        <List
          ordered
          items={[
            "Grattez la zone « Banque » : elle cache un nombre de 17 à 20.",
            "Grattez les 12 zones « Vos jeux » : chacune cache un nombre de 8 à 21 et un montant.",
            "Chaque nombre supérieur à celui de la banque vous fait gagner le montant associé. Les gains s'additionnent.",
            "Un 21 double le montant associé.",
          ]}
        />
      </Section>
      <Section title="Le tableau des lots">
        <p>Pour chaque bloc de 9 millions de tickets, soit 45 millions d&apos;euros de ventes :</p>
        <DataTable
          head={["Lot", "Nombre", "Une chance sur"]}
          rows={[
            ["600 000 €", "2", "4 500 000"],
            ["1 000 €", "100", "90 000"],
            ["500 €", "300", "30 000"],
            ["100 €", "25 000", "360"],
            ["50 €", "120 000", "75"],
            ["20 €", "250 000", "36"],
            ["10 €", "1 400 000", "6,4"],
            ["5 €", "600 000", "15"],
          ]}
        />
        <p>
          Un ticket sur 3,76 est gagnant. Mais un quart des tickets gagnants rapporte 5 €, c&apos;est-à-dire le prix du ticket.
          Un ticket sur cinq environ rapporte vraiment plus que sa mise. En moyenne, un ticket de 5 € redistribue 3,55 €.
        </p>
      </Section>
      <Section title="L'étape digitale : quitte ou double">
        <p>
          Un ticket gagnant donne accès, avec un QR code ou un code, à un jeu en trois manches au plus. Pour un gain de 100 € ou
          moins, vous risquez de tout perdre à chaque manche. Pour un gain supérieur à 100 €, le règlement prévoit que vous conservez au moins la moitié.
        </p>
        <DataTable
          caption="Gain de départ de 100 € ou moins"
          head={["Manche", "Multiplicateur", "Une chance sur"]}
          rows={[
            ["1", "× 1,5", "1,52"],
            ["2", "× 2", "2"],
            ["3", "× 3", "3,03"],
          ]}
        />
        <p>Gagner les trois manches multiplie le lot par 9, avec environ une chance sur 9,2. L&apos;étape digitale est donc presque neutre en moyenne : elle ajoute surtout du risque.</p>
      </Section>
      <Section title="Quelle différence avec le vrai blackjack ?">
        <p>
          Sur le ticket, vous ne prenez aucune décision : tout est fixé à l&apos;impression. Au blackjack, vos choix comptent, et un joueur
          qui suit le <Link href="/strategie-blackjack" className="text-primary underline">tableau de stratégie</Link>{" "}perd en moyenne environ 0,5 % de ses mises, contre 29 % pour ce ticket.
        </p>
      </Section>
    </ArticlePage>
  );
}
