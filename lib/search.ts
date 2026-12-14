import type { Pokemon } from "@/lib/pokeapi";
import { formatPokemonId } from "@/lib/format";

export type SearchFilters = {
  query: string;
  type: string | null;
};

/** Recherche par nom ou par numéro ("pika", "25", "025"), éventuellement limitée à un type. */
export function filterPokemon(pokemon: Pokemon[], { query, type }: SearchFilters) {
  const search = query.trim().toLowerCase();
  return pokemon.filter(
    (p) =>
      (p.name.includes(search) || formatPokemonId(p.id).includes(search)) &&
      (!type || p.types.includes(type)),
  );
}

/** Types réellement présents dans la liste, triés alphabétiquement. */
export function getAvailableTypes(pokemon: Pokemon[]) {
  return [...new Set(pokemon.flatMap((p) => p.types))].sort();
}
