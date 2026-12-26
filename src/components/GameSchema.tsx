export default function GameSchema({ name, url, description }: { name: string; url: string; description: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "WebApplication"],
    name,
    url: `https://blackjack-en-ligne-gratuit.com${url}`,
    description,
    inLanguage: "fr",
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    gamePlatform: "Web Browser",
    genre: "Card Game",
    playMode: "SinglePlayer",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
