import { CHARTS, type Code, type RuleSet } from "@/lib/charts";

const DEALER = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "As"];

/** Ordre d'affichage : les clés numériques d'un objet seraient triées avant les autres. */
const HARD_ORDER = ["17 et +", "16", "15", "13-14", "12", "11", "10", "9", "5-8"];

const CELL: Record<Code, { label: string; className: string }> = {
  T: { label: "Tirer", className: "bg-red-100 text-red-800" },
  R: { label: "Rester", className: "bg-green-100 text-green-900" },
  D: { label: "Doubler, sinon tirer", className: "bg-amber-200 text-amber-950" },
  Dr: { label: "Doubler, sinon rester", className: "bg-amber-300 text-amber-950" },
  Sp: { label: "Séparer", className: "bg-blue-100 text-blue-900" },
  Ab: { label: "Abandonner, sinon tirer", className: "bg-gray-200 text-gray-800" },
  Ar: { label: "Abandonner, sinon rester", className: "bg-gray-300 text-gray-900" },
};

export default function StrategyChart({
  rules,
  current,
}: {
  rules: RuleSet;
  /** Case à entourer pendant une partie. */
  current?: { part: "hard" | "soft" | "pairs"; row: string; up: number };
}) {
  const chart = CHARTS[rules];
  const tables = [
    { part: "hard", title: "Mains dures (sans As compté 11)", head: "Votre main", rows: HARD_ORDER.map((hand) => [hand, chart.hard[hand]]) },
    { part: "soft", title: "Mains souples (avec un As)", head: "Votre main", rows: Object.entries(chart.soft) },
    { part: "pairs", title: "Paires", head: "Paire", rows: Object.entries(chart.pairs) },
  ];
  const used = new Set(tables.flatMap((table) => table.rows.flatMap(([, moves]) => moves.split(" "))));
  return (
    <div>
      <ul className="flex flex-wrap gap-2 mb-5 text-xs">
        {(Object.keys(CELL) as Code[]).filter((code) => used.has(code)).map((code) => (
          <li key={code} className={`${CELL[code].className} rounded px-2 py-1`}>
            <strong>{code}</strong> = {CELL[code].label}
          </li>
        ))}
      </ul>
      {tables.map((table) => (
        <div key={table.title} className="mb-6">
          <h3 className="font-bold text-lg mb-2 text-text">{table.title}</h3>
          <table className="w-full table-fixed text-xs sm:text-sm border-separate border-spacing-0.5 text-center text-text">
            <thead className="bg-felt text-white">
              <tr>
                <th scope="col" className="w-[24%] px-1 py-2 text-left">{table.head}</th>
                {DEALER.map((card) => (
                  <th key={card} scope="col" className="py-2">{card}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map(([hand, moves]) => (
                <tr key={hand}>
                  <th scope="row" className="px-1 py-2 text-left font-medium">{hand}</th>
                  {(moves.split(" ") as Code[]).map((move, i) => (
                    <td key={i} className={`py-2 font-bold rounded-sm ${CELL[move].className} ${current?.part === table.part && current.row === hand && current.up === i + 2 ? "outline-3 outline-card-black" : ""}`}>{move}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
