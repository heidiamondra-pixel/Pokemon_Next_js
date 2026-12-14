import { getTypeColor } from "@/lib/pokemon-types";

const CHIP_CLASSES =
  "cursor-pointer rounded-[5px] border px-2.5 py-[5px] font-mono text-[10px] font-semibold uppercase tracking-[0.05em]";

type TypeFilterProps = {
  types: string[];
  activeType: string | null;
  onChange: (type: string | null) => void;
};

/** Un clic sur un type change le filtre ; cliquer sur le type actif (ou sur « Tous ») le retire. */
export function TypeFilter({ types, activeType, onChange }: TypeFilterProps) {
  return (
    <nav aria-label="Filtrer par type" className="mt-3 flex flex-wrap gap-1.5">
      <button
        onClick={() => onChange(null)}
        aria-pressed={activeType === null}
        className={`${CHIP_CLASSES} ${
          activeType === null ? "border-ink bg-ink text-paper" : "border-line bg-card text-muted"
        }`}
      >
        Tous
      </button>

      {types.map((type) => {
        const color = getTypeColor(type);
        const isActive = activeType === type;

        return (
          <button
            key={type}
            onClick={() => onChange(isActive ? null : type)}
            aria-pressed={isActive}
            className={`${CHIP_CLASSES} ${isActive ? "opacity-100" : "opacity-75"}`}
            style={{
              background: color.background,
              color: color.text,
              borderColor: isActive ? color.text : "transparent",
            }}
          >
            {type}
          </button>
        );
      })}
    </nav>
  );
}
