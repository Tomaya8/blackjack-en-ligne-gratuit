const DEALER = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "As"];

const CELL: Record<string, { label: string; className: string }> = {
  T: { label: "Tirer", className: "bg-red-100 text-red-800" },
  R: { label: "Rester", className: "bg-green-100 text-green-900" },
  D: { label: "Doubler", className: "bg-amber-200 text-amber-950" },
  Sp: { label: "Séparer", className: "bg-blue-100 text-blue-900" },
  Ab: { label: "Abandonner (sinon tirer)", className: "bg-gray-200 text-gray-800" },
};

const TABLES = [
  {
    title: "Mains dures (sans As compté 11)",
    head: "Votre main",
    rows: [
      ["17 et +", "R R R R R R R R R R"],
      ["16", "R R R R R T T Ab Ab Ab"],
      ["15", "R R R R R T T T Ab T"],
      ["13-14", "R R R R R T T T T T"],
      ["12", "T T R R R T T T T T"],
      ["11", "D D D D D D D D D T"],
      ["10", "D D D D D D D D T T"],
      ["9", "T D D D D T T T T T"],
      ["5-8", "T T T T T T T T T T"],
    ],
  },
  {
    title: "Mains souples (avec un As)",
    head: "Votre main",
    rows: [
      ["A,8 et A,9", "R R R R R R R R R R"],
      ["A,7", "R D D D D R R T T T"],
      ["A,6", "T D D D D T T T T T"],
      ["A,4 et A,5", "T T D D D T T T T T"],
      ["A,2 et A,3", "T T T D D T T T T T"],
    ],
  },
  {
    title: "Paires",
    head: "Paire",
    rows: [
      ["A,A et 8,8", "Sp Sp Sp Sp Sp Sp Sp Sp Sp Sp"],
      ["10,10", "R R R R R R R R R R"],
      ["9,9", "Sp Sp Sp Sp Sp R Sp Sp R R"],
      ["7,7", "Sp Sp Sp Sp Sp Sp T T T T"],
      ["6,6", "Sp Sp Sp Sp Sp T T T T T"],
      ["5,5", "D D D D D D D D T T"],
      ["4,4", "T T T Sp Sp T T T T T"],
      ["2,2 et 3,3", "Sp Sp Sp Sp Sp Sp T T T T"],
    ],
  },
];

export default function StrategyChart() {
  return (
    <div id="tableau-blackjack">
      <ul className="flex flex-wrap gap-2 mb-5 text-xs">
        {Object.entries(CELL).map(([code, { label, className }]) => (
          <li key={code} className={`${className} rounded px-2 py-1`}>
            <strong>{code}</strong> = {label}
          </li>
        ))}
      </ul>
      {TABLES.map((table) => (
        <div key={table.title} className="mb-6">
          <h3 className="font-bold text-lg mb-2">{table.title}</h3>
          <table className="w-full table-fixed text-xs sm:text-sm border-separate border-spacing-0.5 text-center">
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
                  {moves.split(" ").map((move, i) => (
                    <td key={i} className={`py-2 font-bold rounded-sm ${CELL[move].className}`}>{move}</td>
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
