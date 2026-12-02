'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ContentSnapshot } from '@/lib/content/repository';
import type { SiteConfig } from '@/lib/content/site';
import type { Photo } from '@/lib/content/media-types';

/**
 * Admin draft store.
 *
 * ⚠️ There is NO backend yet. Edits are saved as drafts in this browser's localStorage
 * only. They do not change the public website and are not shared with other users.
 * Use Export to hand a JSON file to a developer, or connect a backend by implementing
 * `ContentRepository` (see docs/BACKEND_INTEGRATION.md) and replacing `persist()` below
 * with API calls.
 */
export interface AdminData extends ContentSnapshot {
  settings: Pick<SiteConfig, 'whatsapp' | 'phone' | 'email' | 'b2bEmail' | 'address' | 'licence'> & { social: { id: string; label: string; url: string; pending: boolean }[] };
  photos: Photo[];
}

const KEY = 'mada.admin.drafts.v1';

interface Ctx {
  data: AdminData;
  seed: AdminData;
  dirty: boolean;
  savedAt: string | null;
  update: (fn: (d: AdminData) => AdminData) => void;
  reset: () => void;
  exportJson: () => void;
  importJson: (file: File) => Promise<string | null>;
}

const AdminCtx = createContext<Ctx | null>(null);

export function AdminStoreProvider({ seed, children }: { seed: AdminData; children: React.ReactNode }) {
  const [data, setData] = useState<AdminData>(seed);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { data: AdminData; savedAt: string };
        setData({ ...seed, ...parsed.data });
        setSavedAt(parsed.savedAt);
      }
    } catch {
      /* corrupted or unavailable storage → start from seed */
    }
    loaded.current = true;
  }, [seed]);

  const persist = useCallback((d: AdminData) => {
    const at = new Date().toISOString();
    try {
      localStorage.setItem(KEY, JSON.stringify({ data: d, savedAt: at }));
      setSavedAt(at);
    } catch {
      setSavedAt(null);
    }
  }, []);

  const update = useCallback(
    (fn: (d: AdminData) => AdminData) =>
      setData((prev) => {
        const next = fn(structuredClone(prev));
        if (loaded.current) persist(next);
        return next;
      }),
    [persist],
  );

  const value = useMemo<Ctx>(
    () => ({
      data,
      seed,
      dirty: JSON.stringify(data) !== JSON.stringify(seed),
      savedAt,
      update,
      reset: () => {
        try {
          localStorage.removeItem(KEY);
        } catch {
          /* ignore */
        }
        setData(seed);
        setSavedAt(null);
      },
      exportJson: () => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `mada-content-drafts-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
      },
      importJson: async (file) => {
        try {
          const parsed = JSON.parse(await file.text()) as Partial<AdminData>;
          if (!parsed.packages || !parsed.destinations) return 'This file does not look like a MADA content export.';
          const next = { ...seed, ...parsed } as AdminData;
          setData(next);
          persist(next);
          return null;
        } catch {
          return 'Could not read this file.';
        }
      },
    }),
    [data, seed, savedAt, update, persist],
  );

  return <AdminCtx.Provider value={value}>{children}</AdminCtx.Provider>;
}

export function useAdmin() {
  const c = useContext(AdminCtx);
  if (!c) throw new Error('useAdmin must be used inside AdminStoreProvider');
  return c;
}
