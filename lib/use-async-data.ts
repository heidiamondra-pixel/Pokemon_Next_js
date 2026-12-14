"use client";

import { useEffect, useState } from "react";

export type AsyncData<T> =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: T };

/**
 * Charge des données dans le navigateur avec `load(arg)`.
 * `load` doit être une fonction définie hors du composant (référence stable).
 */
export function useAsyncData<T, A>(load: (arg: A) => Promise<T>, arg: A): AsyncData<T> {
  const [result, setResult] = useState<{ arg: A; state: AsyncData<T> }>();

  useEffect(() => {
    let cancelled = false;
    load(arg).then(
      (data) => !cancelled && setResult({ arg, state: { status: "ready", data } }),
      () => !cancelled && setResult({ arg, state: { status: "error" } }),
    );
    return () => {
      cancelled = true;
    };
  }, [load, arg]);

  // Tant que le résultat ne correspond pas à l'argument demandé, on est en chargement.
  return result && Object.is(result.arg, arg) ? result.state : { status: "loading" };
}
