import type { CSSProperties } from "react";
import Link from "next/link";
import { capitalize, formatPokemonId } from "@/lib/format";
import type { Pokemon } from "@/lib/pokeapi";
import { getTypeColor } from "@/lib/pokemon-types";
import { PokemonArtwork } from "./PokemonArtwork";
import { TypeBadge } from "./TypeBadge";

export function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
  const accent = getTypeColor(pokemon.types[0]).background;

  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      // La couleur du type principal est utilisée par le survol, géré en CSS.
      style={{ "--accent": accent } as CSSProperties}
      className="relative flex flex-col items-center rounded-[10px] border border-line bg-card px-3 pb-3 pt-3.5 transition duration-150 hover:-translate-y-0.5 hover:border-(color:--accent) hover:shadow-[0_6px_14px_rgba(38,43,61,0.10)]"
    >
      <span className="absolute left-2 top-2 flex size-[34px] -rotate-6 items-center justify-center rounded-full border-[1.5px] border-rust font-mono text-[10px] font-semibold text-rust opacity-85">
        {formatPokemonId(pokemon.id)}
      </span>

      <div className="mb-2.5 flex aspect-square w-full items-center justify-center rounded-lg bg-specimen">
        <PokemonArtwork
          name={pokemon.name}
          src={pokemon.image}
          sizes="150px"
          className="size-[72%]"
        />
      </div>

      <h3 className="mb-2 font-serif text-base font-semibold text-ink">
        {capitalize(pokemon.name)}
      </h3>
      <div className="flex flex-wrap justify-center gap-[5px]">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
    </Link>
  );
}
