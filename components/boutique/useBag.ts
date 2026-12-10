"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { byKey, type BagLine, type BottleKey } from "@/lib/boutique-data";

/* The shopping bag of the demo boutique. It lives in this tab only (sessionStorage), is never sent anywhere, and is cleared by the demo order. */

const STORE = "bq-bag";
const MAX_EACH = 9;

/** Whatever was stored is checked line by line: only real fragrances in real sizes, quantities 1 to 9. */
function sane(raw: unknown): BagLine[] {
  if (!Array.isArray(raw)) return [];
  const out: BagLine[] = [];
  for (const r of raw) {
    const x = r as Partial<BagLine> | null;
    const p = byKey(String(x?.key));
    const ml = Number(x?.ml);
    const qty = Math.round(Number(x?.qty));
    if (!p || !p.sizes.some((s) => s.ml === ml) || !(qty >= 1)) continue;
    const have = out.find((l) => l.key === p.key && l.ml === ml);
    if (have) have.qty = Math.min(MAX_EACH, have.qty + qty);
    else out.push({ key: p.key, ml, qty: Math.min(MAX_EACH, qty) });
  }
  return out;
}

export interface Bag {
  lines: BagLine[];
  add(key: BottleKey, ml: number): void;
  /** quantity 0 takes the line out */
  setQty(key: string, ml: number, qty: number): void;
  clear(): void;
}

export function useBag(): Bag {
  const [lines, setLines] = useState<BagLine[]>([]);
  const ref = useRef<BagLine[]>([]);

  useEffect(() => {
    let saved: BagLine[] = [];
    try { const j = sessionStorage.getItem(STORE); if (j) saved = sane(JSON.parse(j)); } catch { /* private mode: the bag lasts until the page closes */ }
    if (saved.length) { ref.current = saved; queueMicrotask(() => setLines(saved)); }
  }, []);

  const commit = useCallback((next: BagLine[]) => {
    ref.current = next;
    setLines(next);
    try { sessionStorage.setItem(STORE, JSON.stringify(next)); } catch { /* ignore */ }
  }, []);

  const add = useCallback((key: BottleKey, ml: number) => {
    const next = ref.current.map((l) => ({ ...l }));
    const have = next.find((l) => l.key === key && l.ml === ml);
    if (have) have.qty = Math.min(MAX_EACH, have.qty + 1);
    else next.push({ key, ml, qty: 1 });
    commit(next);
  }, [commit]);

  const setQty = useCallback((key: string, ml: number, qty: number) => {
    const q = Math.max(0, Math.min(MAX_EACH, Math.round(qty)));
    commit(ref.current.flatMap((l) => (l.key === key && l.ml === ml ? (q > 0 ? [{ ...l, qty: q }] : []) : [l])));
  }, [commit]);

  const clear = useCallback(() => commit([]), [commit]);

  return { lines, add, setQty, clear };
}
