import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-[980px] flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="font-serif text-2xl font-semibold">Spécimen introuvable</h1>
      <p className="text-muted">Ce Pokémon ne figure pas dans le carnet.</p>
      <Link href="/" className="font-mono text-xs uppercase tracking-[0.05em] text-rust hover:underline">
        ← Retour au Pokédex
      </Link>
    </main>
  );
}
