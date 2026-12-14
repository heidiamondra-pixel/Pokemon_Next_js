"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-[980px] flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-rust">Impossible de charger les données. Vérifie ta connexion et réessaie.</p>
      <button
        onClick={reset}
        className="cursor-pointer rounded-lg border border-line bg-card px-3.5 py-2 font-mono text-xs uppercase tracking-[0.04em] text-muted hover:text-ink"
      >
        Réessayer
      </button>
    </main>
  );
}
