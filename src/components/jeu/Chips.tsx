export const CHIPS = [
  { value: 5, color: "#b3261e" },
  { value: 25, color: "#1a6fb0" },
  { value: 100, color: "#1a1a2e" },
  { value: 500, color: "#6b3fa0" },
];

const colorVar = (color: string) => ({ "--chip": color }) as React.CSSProperties;

export function Chip({ value, color }: { value: number; color: string }) {
  return (
    <span className="jeu-chip" style={colorVar(color)}>
      <span>{value}</span>
    </span>
  );
}

/** Pile de jetons pour une mise, cinq jetons au plus à l'écran. */
export function ChipStack({ amount, className = "" }: { amount: number; className?: string }) {
  const stack: { value: number; color: string }[] = [];
  let rest = amount;
  for (const chip of [...CHIPS].reverse()) {
    while (rest >= chip.value && stack.length < 5) {
      stack.push(chip);
      rest -= chip.value;
    }
  }
  if (stack.length === 0) stack.push(CHIPS[0]);
  return (
    <span className={`jeu-stack ${className}`} aria-hidden="true">
      {stack.map((chip, i) => (
        <span key={i} className="jeu-chip is-flat" style={colorVar(chip.color)} />
      ))}
    </span>
  );
}
