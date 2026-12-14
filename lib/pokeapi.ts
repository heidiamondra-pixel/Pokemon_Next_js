const API_URL = "https://pokeapi.co/api/v2";

/** L'application affiche les 100 premiers Pokémon. */
export const POKEMON_COUNT = 100;

export type Pokemon = {
  id: number;
  name: string;
  /** Image officielle, ou null si PokeAPI n'en fournit pas. */
  image: string | null;
  types: string[];
  /** En décimètres (unité de PokeAPI). */
  height: number;
  /** En hectogrammes (unité de PokeAPI). */
  weight: number;
  abilities: string[];
  stats: { name: string; value: number }[];
};

// Uniquement les champs de la réponse PokeAPI dont on a besoin.
type ApiPokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
  sprites: {
    front_default: string | null;
    other?: { "official-artwork"?: { front_default: string | null } };
  };
};

type ApiSpecies = {
  flavor_text_entries: { flavor_text: string; language: { name: string } }[];
};

/** Renvoie null si la ressource n'existe pas, lève une erreur pour toute autre panne. */
async function fetchFromApi<T>(path: string): Promise<T | null> {
  const response = await fetch(`${API_URL}${path}`);
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`PokeAPI a répondu ${response.status} pour ${path}`);
  }
  return response.json();
}

/** Renvoie l'id numérique si `value` désigne un Pokémon de l'application, sinon null. */
export function parsePokemonId(value: string) {
  if (!/^\d+$/.test(value)) return null;
  const id = Number(value);
  return id >= 1 && id <= POKEMON_COUNT ? id : null;
}

export async function getPokemon(id: number): Promise<Pokemon | null> {
  const data = await fetchFromApi<ApiPokemon>(`/pokemon/${id}`);
  if (!data) return null;

  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other?.["official-artwork"]?.front_default ??
      data.sprites.front_default,
    types: data.types.map((t) => t.type.name),
    height: data.height,
    weight: data.weight,
    abilities: data.abilities.map((a) => a.ability.name),
    stats: data.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
  };
}

const BATCH_SIZE = 10;

/** Charge les Pokémon par lots de 10 pour ne pas saturer la connexion. */
export async function getPokemonList(): Promise<Pokemon[]> {
  const ids = Array.from({ length: POKEMON_COUNT }, (_, index) => index + 1);
  const pokemon: (Pokemon | null)[] = [];

  for (let start = 0; start < ids.length; start += BATCH_SIZE) {
    const batch = ids.slice(start, start + BATCH_SIZE);
    pokemon.push(...(await Promise.all(batch.map(getPokemon))));
  }
  return pokemon.filter((p) => p !== null);
}

/** Description du Pokédex : en français si disponible, sinon en anglais. */
export async function getFlavorText(id: number): Promise<string | null> {
  const species = await fetchFromApi<ApiSpecies>(`/pokemon-species/${id}`);
  const entries = species?.flavor_text_entries ?? [];
  const entry =
    entries.find((e) => e.language.name === "fr") ??
    entries.find((e) => e.language.name === "en");

  return entry ? entry.flavor_text.replace(/\s+/g, " ") : null;
}

export type PokemonProfileData = { pokemon: Pokemon; flavorText: string | null };

/** Tout ce qu'il faut pour la fiche détail, ou null si le Pokémon n'existe pas. */
export async function getPokemonProfile(id: number): Promise<PokemonProfileData | null> {
  const [pokemon, flavorText] = await Promise.all([getPokemon(id), getFlavorText(id)]);
  return pokemon ? { pokemon, flavorText } : null;
}
