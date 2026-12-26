"use client";

import { useState } from "react";
import StrategyChart from "@/components/StrategyChart";
import { RULE_LABELS, type RuleSet } from "@/lib/charts";
import { track } from "@/lib/track";

const PDF: Record<RuleSet, string> = {
  fr: "/tableau-blackjack-francais.pdf",
  s17: "/tableau-blackjack.pdf",
  us: "/tableau-blackjack-americain.pdf",
};

export default function StrategyTabs() {
  const [rules, setRules] = useState<RuleSet>("fr");
  return (
    <div>
      <div role="group" aria-label="Règles de la table" className="flex flex-wrap gap-2 mb-3">
        {(Object.keys(RULE_LABELS) as RuleSet[]).map((key) => (
          <button
            key={key}
            onClick={() => setRules(key)}
            aria-pressed={rules === key}
            className={`px-4 min-h-11 rounded-lg font-semibold text-sm border transition-colors ${rules === key ? "bg-primary text-white border-primary" : "border-gray-300 text-text hover:bg-gray-50"}`}
          >
            {RULE_LABELS[key].name}
          </button>
        ))}
      </div>
      <p className="text-sm text-text-light mb-5">{RULE_LABELS[rules].short}.</p>
      <StrategyChart rules={rules} />
      <a
        href={PDF[rules]}
        download
        onClick={() => track("pdf_telecharge", { fichier: PDF[rules] })}
        className="inline-block bg-accent hover:bg-accent-dark text-card-black font-bold px-5 py-3 rounded-lg transition-colors"
      >
        Télécharger ce tableau en PDF
      </a>
    </div>
  );
}
