'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Package shortlist for side-by-side comparison (max 3).
 * Stored in localStorage ON THIS DEVICE ONLY — a per-visitor convenience, not synced anywhere.
 */
const KEY = 'mada.shortlist.v1';
const MAX = 3;

interface Ctx {
  items: string[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => 'added' | 'removed' | 'full';
  clear: () => void;
  max: number;
}

const ShortlistCtx = createContext<Ctx | null>(null);

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw).slice(0, MAX));
    } catch {
      /* storage unavailable: shortlist stays in memory */
    }
  }, []);

  const persist = (next: string[]) => {
    setItems(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const toggle = useCallback(
    (slug: string): 'added' | 'removed' | 'full' => {
      if (items.includes(slug)) {
        persist(items.filter((s) => s !== slug));
        return 'removed';
      }
      if (items.length >= MAX) return 'full';
      persist([...items, slug]);
      return 'added';
    },
    [items],
  );

  const value = useMemo<Ctx>(
    () => ({ items, has: (s) => items.includes(s), toggle, clear: () => persist([]), max: MAX }),
    [items, toggle],
  );
  return <ShortlistCtx.Provider value={value}>{children}</ShortlistCtx.Provider>;
}

export function useShortlist() {
  const ctx = useContext(ShortlistCtx);
  if (!ctx) throw new Error('useShortlist must be used within ShortlistProvider');
  return ctx;
}
