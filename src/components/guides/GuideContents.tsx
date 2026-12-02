'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

/** Sticky contents for a guide: the section being read is highlighted, with a gold marker and its number. */
export function GuideContents({ label, items }: { label: string; items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <p className="meta text-slate">{label}</p>
      <ol className="mt-5 space-y-1 border-s border-line">
        {items.map((it, i) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? 'location' : undefined}
                className={cn(
                  '-ms-px flex gap-3 border-s-2 py-2 ps-4 text-sm leading-snug transition-colors duration-300',
                  on ? 'border-gold-500 font-semibold text-ink-900' : 'border-transparent text-slate hover:text-ink-900',
                )}
              >
                <span className={cn('num shrink-0 text-xs', on ? 'text-gold-700' : 'text-slate/70')}>{String(i + 1).padStart(2, '0')}</span>
                {it.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
