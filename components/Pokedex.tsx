"use client";

import { useState } from "react";
import { getPokemonList } from "@/lib/pokeapi";
import { filterPokemon, getAvailableTypes } from "@/lib/search";
import { useAsyncData } from "@/lib/use-async-data";
import { PokedexLayout } from "./PokedexLayout";
import { PokemonCard } from "./PokemonCard";
import { SearchInput } from "./SearchInput";
import { TypeFilter } from "./TypeFilter";

/** Liste des Pokémon avec recherche et filtre par type. */
export function Pokedex() {
  const list = useAsyncData(getPokemonList, null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string | null>(null);

  if (list.status === "loading") {
    return (
      <PokedexLayout>
        <p className="py-10 text-center font-mono text-xs text-muted">Collecte des spécimens...</p>
      </PokedexLayout>
    );
  }

  if (list.status === "error") {
    return (
      <PokedexLayout>
        <p className="text-center text-rust">
          Impossible de charger les données. Vérifie ta connexion et réessaie.
        </p>
      </PokedexLayout>
    );
  }

  const results = filterPokemon(list.data, { query, type });

  return (
    <PokedexLayout
      controls={
        <>
          <SearchInput value={query} onChange={setQuery} />
          <TypeFilter types={getAvailableTypes(list.data)} activeType={type} onChange={setType} />
        </>
      }
    >
      {results.length === 0 ? (
        <p className="text-center text-muted">Aucun spécimen ne correspond à cette recherche.</p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3.5">
          {results.map((pokemon) => (
            <li key={pokemon.id} className="flex flex-col">
              <PokemonCard pokemon={pokemon} />
            </li>
          ))}
        </ul>
      )}
    </PokedexLayout>
  );
}
