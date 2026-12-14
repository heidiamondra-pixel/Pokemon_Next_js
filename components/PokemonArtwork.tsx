import Image from "next/image";

type PokemonArtworkProps = {
  name: string;
  src: string | null;
  sizes: string;
  /** Classes de taille du cadre, par exemple "size-24". */
  className: string;
  priority?: boolean;
};

/** Image d'un Pokémon, ou un « ... » si PokeAPI n'en fournit pas. */
export function PokemonArtwork({ name, src, sizes, className, priority }: PokemonArtworkProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {src ? (
        // `unoptimized` : le navigateur charge l'image directement, sans passer par le serveur Next.js.
        <Image src={src} alt={name} fill sizes={sizes} priority={priority} unoptimized className="object-contain" />
      ) : (
        <span className="font-mono text-[11px] text-muted">...</span>
      )}
    </div>
  );
}
