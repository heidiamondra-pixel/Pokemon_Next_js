const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

const MAX_STAT = 160;

export function StatBar({ name, value }: { name: string; value: number }) {
  const percent = Math.min(100, Math.round((value / MAX_STAT) * 100));

  return (
    <div className="mb-2">
      <div className="mb-[3px] flex justify-between font-mono text-[11px] text-muted">
        <span>{STAT_LABELS[name] ?? name}</span>
        <span>{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-[3px] bg-track">
        <div className="h-full rounded-[3px] bg-moss" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
