import { formatPokemonId } from "@/lib/format";
import { POKEMON_COUNT } from "@/lib/pokeapi";

type PokedexLayoutProps = {
  /** Barre de recherche et filtres, affichés sous le titre. */
  controls?: React.ReactNode;
  children: React.ReactNode;
};

/** Cadre de la page d'accueil : en-tête (titre + contrôles) et zone de contenu. */
export function PokedexLayout({ controls, children }: PokedexLayoutProps) {
  return (
    <>
      <header className="border-b border-line bg-paper px-6 pb-5 pt-9">
        <div className="mx-auto max-w-[980px]">
          <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-rust">
            Carnet de terrain · N°001 — N°{formatPokemonId(POKEMON_COUNT)}
          </p>
          <h1 className="mb-4 font-serif text-4xl font-bold text-ink">Pokédex régional</h1>
          {controls}
        </div>
      </header>

      <main className="mx-auto w-full max-w-[980px] p-6">{children}</main>
    </>
  );
}
