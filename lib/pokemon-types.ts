type TypeColor = { background: string; text: string };

const TYPE_COLORS: Record<string, TypeColor> = {
  normal: { background: "#C7C3AE", text: "#4A4838" },
  fire: { background: "#E8895A", text: "#5C2A0E" },
  water: { background: "#6FA8D6", text: "#0F3654" },
  electric: { background: "#E8C547", text: "#5A4408" },
  grass: { background: "#7CAE6A", text: "#20401A" },
  ice: { background: "#9ED4CE", text: "#12433E" },
  fighting: { background: "#C0604B", text: "#3F1710" },
  poison: { background: "#A171B5", text: "#331B3E" },
  ground: { background: "#D8B96A", text: "#4B3A11" },
  flying: { background: "#A5B4E0", text: "#28305A" },
  psychic: { background: "#E27FA0", text: "#4E1729" },
  bug: { background: "#A6B54A", text: "#333D14" },
  rock: { background: "#BCA75E", text: "#3E340F" },
  ghost: { background: "#7E71A8", text: "#241C42" },
  dragon: { background: "#7A6BD1", text: "#211947" },
  dark: { background: "#8A7867", text: "#2A2019" },
  steel: { background: "#AEB6C0", text: "#333A42" },
  fairy: { background: "#E5A5C4", text: "#4E1F35" },
};

const FALLBACK_COLOR: TypeColor = { background: "#cccccc", text: "#333333" };

export function getTypeColor(type: string): TypeColor {
  return TYPE_COLORS[type] ?? FALLBACK_COLOR;
}
