import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import FAQSchema from "@/components/FAQSchema";
import BlackjackGame from "@/components/BlackjackGame";
import GameSchema from "@/components/GameSchema";
import TopBlackjackCasinos from "@/components/TopBlackjackCasinos";

export const metadata: Metadata = {
  title: { absolute: "Blackjack en Ligne Gratuit : Défi du Jour, Tableau et Outils" },
  description:
    "Un défi de blackjack gratuit chaque jour, une table sans inscription et les outils pour apprendre : tableau de stratégie, entraînement et calculateur.",
};

const variants = [
  { href: "/blackjack-europeen", title: "Blackjack Européen", desc: "Règles classiques, une seule main pour le croupier, avantage réduit pour la maison." },
  { href: "/blackjack-americain", title: "Blackjack Américain", desc: "Le croupier reçoit deux cartes dont une face cachée. La variante la plus populaire." },
  { href: "/blackjack-live", title: "Blackjack Live", desc: "Jouez avec de vrais croupiers en direct pour une expérience immersive." },
  { href: "/blackjack-multi-mains", title: "Blackjack Multi-mains", desc: "Jouez plusieurs mains simultanément pour multiplier l'action." },
];

const strategies = [
  { icon: "📊", title: "Stratégie de base", desc: "Le tableau optimal qui réduit l'avantage de la maison à moins de 0,5%." },
  { icon: "🧮", title: "Comptage de cartes", desc: "Comprendre les principes mathématiques derrière cette technique célèbre." },
  { icon: "💰", title: "Gestion de bankroll", desc: "Comment gérer votre capital pour jouer plus longtemps et plus sereinement." },
];

const guides = [
  { href: "/blackjack-gratuit", title: "Blackjack gratuit", desc: "La table sans limite, règles françaises ou américaines." },
  { href: "/entrainement-blackjack", title: "S'entraîner", desc: "20 mains, une correction après chaque décision." },
  { href: "/strategie-blackjack", title: "Tableau blackjack", desc: "Règles françaises, classiques et américaines, avec PDF." },
  { href: "/calculateur-blackjack", title: "Calculateur", desc: "La meilleure décision et vos chances pour chaque main." },
  { href: "/regles-blackjack", title: "Règles du blackjack", desc: "Comment jouer, avec les règles des casinos français." },
  { href: "/valeur-cartes-blackjack", title: "Valeur des cartes", desc: "L'As, les figures et les mains souples." },
  { href: "/blackjack-side-bets", title: "Side bets", desc: "21+3 et paire parfaite : gains et probabilités." },
  { href: "/video-poker-gratuit", title: "Vidéo poker gratuit", desc: "Cinq cartes, un tirage, et le meilleur choix calculé." },
  { href: "/blackjack-demo", title: "Blackjack en démo", desc: "Les sites où jouer sans compte, comparés." },
  { href: "/application-blackjack", title: "Applications", desc: "Hors ligne, multijoueur ou pour apprendre." },
  { href: "/jeu-21-cartes", title: "Le 21 entre amis", desc: "Jouer à la maison avec un simple jeu de cartes." },
  { href: "/maxi-black-jack-fdj", title: "Maxi Black Jack FDJ", desc: "Règles, lots et chances de gagner du ticket." },
];

const recentArticles = [
  { href: "/blog/las-vegas-21-histoire-vraie", title: "Las Vegas 21 : la vraie histoire derrière le film", date: "2026-12-26", image: "/images/blog/comptage-cartes.jpg" },
  { href: "/blog/comment-gagner-au-blackjack", title: "Comment gagner au blackjack : mythe ou réalité ?", date: "2026-03-20", image: "/images/blog/gagner-blackjack.jpg" },
  { href: "/blog/quand-doubler-blackjack", title: "Quand doubler au blackjack : guide stratégique", date: "2026-03-18", image: "/images/blog/quand-doubler.jpg" },
  { href: "/blog/erreurs-frequentes-blackjack", title: "Les 10 erreurs les plus fréquentes au blackjack", date: "2026-03-15", image: "/images/blog/erreurs-blackjack.jpg" },
  { href: "/blog/probabilites-blackjack-guide", title: "Les probabilités au blackjack : les maths du jeu", date: "2026-03-09", image: "/images/blog/probabilites.jpg" },
  { href: "/blog/psychologie-joueur-blackjack", title: "La psychologie du joueur de blackjack", date: "2026-03-04", image: "/images/blog/psychologie-joueur.jpg" },
];

const faqItems = [
  { question: "Peut-on jouer au blackjack en ligne gratuitement ?", answer: "Oui. La table en haut de cette page fonctionne sans compte, sans téléchargement et sans argent réel, sur ordinateur et sur mobile." },
  { question: "Quelle est la meilleure stratégie au blackjack ?", answer: "La stratégie de base, fondée sur des calculs mathématiques, est la méthode la plus efficace. Elle indique la meilleure action (tirer, rester, doubler, séparer) selon votre main et la carte visible du croupier." },
  { question: "Le blackjack en ligne est-il truqué ?", answer: "Les casinos en ligne régulés utilisent des générateurs de nombres aléatoires (RNG) certifiés par des organismes indépendants. Choisissez toujours des plateformes licenciées pour garantir l'équité du jeu." },
  { question: "Quelle est la différence entre le blackjack européen et américain ?", answer: "La différence principale est que dans le blackjack américain, le croupier reçoit deux cartes (une face cachée), tandis qu'en version européenne, il ne reçoit sa seconde carte qu'après que les joueurs ont joué." },
  { question: "Combien de temps faut-il pour apprendre le blackjack ?", answer: "Les règles de base s'apprennent en quelques minutes. Maîtriser la stratégie de base demande quelques heures de pratique. Devenir un joueur expert peut prendre plusieurs semaines d'entraînement régulier." },
];

export default function HomePage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 pt-5 md:pt-8">
        <h1 className="text-2xl md:text-4xl font-bold mb-2">Blackjack en ligne gratuit : le défi du jour</h1>
        <p className="md:text-lg text-text-light mb-4 md:mb-6 max-w-3xl">
          Dix mains, le même sabot pour tous, sans inscription. Pour jouer sans limite, passez à la{" "}
          <Link href="/blackjack-gratuit" className="text-primary underline">table de blackjack gratuit</Link>.
        </p>
        <BlackjackGame defaultMode="defi" />
        <GameSchema
          name="Défi blackjack du jour"
          url="/"
          description="Dix mains de blackjack avec des jetons fictifs, le même sabot pour tous les joueurs, un nouveau défi chaque jour."
        />
      </section>

      {/* Outils et guides */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Apprendre et progresser</h2>
          <p className="text-text-light mb-8">
            Vous débutez ? Suivez le <Link href="/guide-blackjack" className="text-primary underline">guide du blackjack en cinq étapes</Link>.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {guides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group bg-white border border-gray-200 rounded-xl p-5 hover:border-accent transition-colors"
              >
                <h3 className="font-bold mb-1 group-hover:text-accent-dark">{guide.title}</h3>
                <p className="text-sm text-text-light">{guide.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Variantes */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          Variantes populaires du blackjack
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {variants.map((v) => (
            <Link
              key={v.href}
              href={v.href}
              className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-accent hover:shadow-lg transition-all"
            >
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors">
                {v.title}
              </h3>
              <p className="text-sm text-text-light">{v.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Stratégies */}
      <section className="bg-card-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Stratégies essentielles
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {strategies.map((s) => (
              <div key={s.title} className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
          <Link
            href="/strategie-blackjack"
            className="inline-block bg-accent hover:bg-accent-dark text-card-black font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Découvrir la stratégie complète
          </Link>
        </div>
      </section>

      {/* Lead capture mid-page */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <LeadForm variant="banner" />
      </section>

      {/* Top blackjack casinos */}
      <section className="max-w-7xl mx-auto px-4">
        <TopBlackjackCasinos limit={4} />
      </section>

      {/* Articles récents */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Articles récents</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {recentArticles.map((article) => (
            <Link
              key={article.href}
              href={article.href}
              className="group border border-gray-200 rounded-xl overflow-hidden hover:border-accent hover:shadow-lg transition-all"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <time className="text-xs text-text-light">{article.date}</time>
                <h3 className="font-bold mt-2 group-hover:text-accent transition-colors">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/blog" className="text-primary font-semibold hover:text-accent transition-colors">
            Voir tous les articles →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 pb-16">
        <FAQSchema items={faqItems} />
      </section>
    </>
  );
}
