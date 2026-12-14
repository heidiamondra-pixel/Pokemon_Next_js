"use client";

import { notFound } from "next/navigation";
import { getPokemonProfile } from "@/lib/pokeapi";
import { useAsyncData } from "@/lib/use-async-data";
import { PokemonProfile } from "./PokemonProfile";

/** Charge la fiche d'un Pokémon dans le navigateur, puis l'affiche. */
export function PokemonDetails({ id }: { id: number }) {
  const profile = useAsyncData(getPokemonProfile, id);

  if (profile.status === "loading") {
    return <p className="py-10 text-center font-mono text-xs text-muted">Chargement du spécimen...</p>;
  }
  if (profile.status === "error") {
    return (
      <p className="text-center text-rust">
        Impossible de charger les données. Vérifie ta connexion et réessaie.
      </p>
    );
  }
  if (!profile.data) notFound();

  return <PokemonProfile pokemon={profile.data.pokemon} flavorText={profile.data.flavorText} />;
}
