export function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** 7 -> "007" */
export function formatPokemonId(id: number) {
  return String(id).padStart(3, "0");
}
