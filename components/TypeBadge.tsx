import { getTypeColor } from "@/lib/pokemon-types";

export function TypeBadge({ type }: { type: string }) {
  const color = getTypeColor(type);

  return (
    <span
      className="inline-block rounded-[3px] px-2 py-[3px] font-mono text-[10px] font-semibold uppercase tracking-[0.06em]"
      style={{ background: color.background, color: color.text }}
    >
      {type}
    </span>
  );
}
