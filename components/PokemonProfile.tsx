import { capitalize, formatPokemonId } from "@/lib/format";
import type { Pokemon } from "@/lib/pokeapi";
import { getTypeColor } from "@/lib/pokemon-types";
import { PokemonArtwork } from "./PokemonArtwork";
import { StatBar } from "./StatBar";
import { TypeBadge } from "./TypeBadge";

type PokemonProfileProps = {
  pokemon: Pokemon;
  flavorText: string | null;
};

function InfoItem({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <dt className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.05em] text-muted">{label}</dt>
      <dd className="text-sm text-ink">{children}</dd>
    </div>
  );
}

/** Fiche détaillée d'un Pokémon : numéro, image, types, mensurations, description et statistiques. */
export function PokemonProfile({ pokemon, flavorText }: PokemonProfileProps) {
  const abilities = pokemon.abilities
    .map((ability) => capitalize(ability.replaceAll("-", " ")))
    .join(", ");

  return (
    <article
      className="mx-auto w-full max-w-[460px] rounded-[14px] border-2 bg-card"
      style={{ borderColor: getTypeColor(pokemon.types[0]).background }}
    >
      <div className="flex items-center gap-4 px-[22px] pb-1.5 pt-[22px]">
        <PokemonArtwork
          name={pokemon.name}
          src={pokemon.image}
          sizes="144px"
          className="size-36 shrink-0 rounded-[10px] bg-sand p-2"
          priority
        />
        <div>
          <p className="mb-0.5 font-mono text-[11px] text-rust">N°{formatPokemonId(pokemon.id)}</p>
          <h1 className="font-serif text-2xl font-semibold text-ink">{capitalize(pokemon.name)}</h1>
          <div className="mt-2 flex gap-[5px]">
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
        </div>
      </div>

      <dl className="flex gap-[18px] px-[22px] py-4">
        <InfoItem label="Taille" className="flex-1">
          {(pokemon.height / 10).toFixed(1)} m
        </InfoItem>
        <InfoItem label="Poids" className="flex-1">
          {(pokemon.weight / 10).toFixed(1)} kg
        </InfoItem>
        <InfoItem label="Talents" className="flex-[1.4]">
          {abilities}
        </InfoItem>
      </dl>

      {flavorText && (
        <p className="mx-[22px] mb-4 border-l-2 border-line pl-3 font-serif text-[13.5px] italic leading-[1.55] text-[#4a4838]">
          {flavorText}
        </p>
      )}

      <section className="px-[22px] pb-[22px] pt-1">
        <h2 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.05em] text-muted">
          Statistiques
        </h2>
        {pokemon.stats.map((stat) => (
          <StatBar key={stat.name} name={stat.name} value={stat.value} />
        ))}
      </section>
    </article>
  );
}
