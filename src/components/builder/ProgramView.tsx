'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Pencil, Printer } from 'lucide-react';
import { WaIcon } from '@/components/layout/WhatsAppDock';
import { localeHref, type Locale } from '@/lib/i18n';
import { decodeProgram } from '@/lib/builder/program';
import type { BuilderCity, ProgramInput } from '@/lib/builder/types';
import { composeMessage, waLink } from '@/lib/whatsapp';
import { B } from './copy';
import { ProgramSheet, programTitle } from './ProgramSheet';

/**
 * "View the program online": renders a program shared as a link (#p=…). Works for the visitor and for the
 * MADA team member who receives the link on WhatsApp. Nothing is fetched or stored; the link holds it all.
 */
export function ProgramView({ locale, cities }: { locale: Locale; cities: BuilderCity[] }) {
  const [state, setState] = useState<{ program: ProgramInput | null; code: string } | null>(null);

  useEffect(() => {
    const read = () => {
      const code = new URLSearchParams(window.location.hash.slice(1)).get('p') ?? '';
      setState({ program: code ? decodeProgram(code) : null, code });
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  if (!state) return <p className="py-20 text-center text-slate">…</p>;
  if (!state.program)
    return (
      <div className="rounded-[2rem] bg-white p-10 text-center">
        <p className="text-lg">{B.invalidLink[locale]}</p>
        <Link href={localeHref(locale, '/plan')} className="mt-6 inline-flex h-12 items-center rounded-full bg-steel px-6 text-sm font-semibold text-white">
          {B.buildOwn[locale]}
        </Link>
      </div>
    );

  const p = state.program;
  const message = composeMessage(locale, B.waHeading[locale], [
    [B.programNo[locale], p.ref],
    [B.program[locale], programTitle(p, locale)],
    [B.viewOnline[locale], window.location.href],
  ]);

  return (
    <div>
      <div className="no-print mb-6 flex flex-wrap gap-2">
        <a href={waLink('custom', message)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-mada-cyan px-6 text-sm font-semibold text-aqua-ink hover:bg-cyan-bright">
          <WaIcon className="size-5" /> {B.send[locale]}
        </a>
        <Link href={`${localeHref(locale, '/plan')}#p=${state.code}`} className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold hover:border-mada-cyan">
          <Pencil size={15} aria-hidden="true" /> {B.edit[locale]}
        </Link>
        <button type="button" onClick={() => window.print()} className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold hover:border-mada-cyan">
          <Printer size={16} aria-hidden="true" /> {B.print[locale]}
        </button>
      </div>
      <ProgramSheet program={p} cities={cities} locale={locale} />
    </div>
  );
}