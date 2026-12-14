import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PokemonDetails } from "@/components/PokemonDetails";
import { parsePokemonId, POKEMON_COUNT } from "@/lib/pokeapi";

export const metadata: Metadata = { title: "Fiche Pokémon — Pokédex régional" };

export function generateStaticParams() {
  return Array.from({ length: POKEMON_COUNT }, (_, index) => ({ id: String(index + 1) }));
}

export default async function PokemonPage({ params }: PageProps<"/pokemon/[id]">) {
  const id = parsePokemonId((await params).id);
  if (!id) notFound();

  return (
    <main className="mx-auto w-full max-w-[980px] px-6 py-8">
      <Link
        href="/"
        className="mb-5 inline-block font-mono text-xs uppercase tracking-[0.05em] text-muted hover:text-ink"
      >
        ← Retour au Pokédex
      </Link>
      <PokemonDetails id={id} />
    </main>
  );
}
