import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "À Propos : Méthode, Sources et Financement",
  description: "Comment blackjack-en-ligne-gratuit.com calcule ses chiffres, d'où viennent ses sources, comment le site est financé et comment signaler une erreur.",
  alternates: { canonical: "/a-propos" },
};

export default function AProposPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]} />

      <article className="max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">À propos de blackjack-en-ligne-gratuit.com</h1>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Ce que vous trouvez ici</h2>
          <p className="text-text-light leading-relaxed mb-4">
            Un jeu de blackjack gratuit, un entraînement, un calculateur et des guides en français. Rien ne se joue en argent réel sur ce site.
          </p>
          <p className="text-text-light leading-relaxed mb-4">
            Nous n&apos;avons pas de méthode pour gagner. Même bien joué, le blackjack fait perdre environ 0,5 % des mises en moyenne.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">D&apos;où viennent nos chiffres</h2>
          <ul className="space-y-2 text-text-light list-disc pl-5">
            <li>Les tableaux de stratégie et les gains moyens sont calculés par notre propre programme, le même que celui du jeu et du calculateur.</li>
            <li>Les règles françaises viennent de l&apos;arrêté du 14 mai 2007. Les pages qui citent une loi, un tarif ou un règlement donnent leur source en bas de page.</li>
            <li>Quand un chiffre vient d&apos;une simulation, nous indiquons le nombre de mains jouées et les règles utilisées.</li>
          </ul>
          <p className="text-text-light leading-relaxed mt-4">
            La méthode est détaillée dans notre <Link href="/blog/probabilites-blackjack-guide#methode" className="text-primary underline">page sur les probabilités</Link>.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Comment le site est financé</h2>
          <p className="text-text-light leading-relaxed mb-4">
            Certaines pages contiennent des liens affiliés vers des casinos en ligne. Nous pouvons recevoir une commission si vous vous inscrivez par ces liens. Le jeu, l&apos;entraînement et les guides restent gratuits.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Une erreur ?</h2>
          <p className="text-text-light leading-relaxed mb-4">
            Signalez-la à l&apos;adresse ci-dessous, avec le lien de la page. Nous corrigeons les erreurs vérifiées.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Contact</h2>
          <p className="text-text-light leading-relaxed">
            Pour toute question, suggestion ou demande de collaboration éditoriale,
            vous pouvez nous contacter par email à{" "}
            <strong>contact@blackjack-en-ligne-gratuit.com</strong>.
          </p>
        </section>
      </article>
    </div>
  );
}
