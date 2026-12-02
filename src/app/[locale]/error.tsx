'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const COPY = {
  ar: {
    eyebrow: 'MADA TRAVEL',
    title: 'حدثت مشكلة أثناء تحميل الصفحة',
    desc: 'نعتذر عن هذا الخلل المؤقت. يمكنك إعادة المحاولة أو العودة إلى الصفحة الرئيسية.',
    retry: 'إعادة المحاولة',
    home: 'الرئيسية',
  },
  en: {
    eyebrow: 'MADA TRAVEL',
    title: 'Something went wrong loading this page',
    desc: 'Sorry for the temporary issue. You can try again or return to the home page.',
    retry: 'Try again',
    home: 'Home',
  },
  fr: {
    eyebrow: 'MADA TRAVEL',
    title: 'Un problème est survenu lors du chargement',
    desc: 'Désolé pour ce contretemps. Vous pouvez réessayer ou revenir à l’accueil.',
    retry: 'Réessayer',
    home: 'Accueil',
  },
} as const;

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale === 'en' || params?.locale === 'fr' ? params.locale : 'ar';
  const isArabic = locale === 'ar';
  const copy = COPY[locale];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section
      dir={isArabic ? 'rtl' : 'ltr'}
      className="flex min-h-[70vh] items-center justify-center bg-ink-900 px-6 py-24 text-white"
    >
      <div className="w-full max-w-md text-center">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold-300">
          {copy.eyebrow}
        </p>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {copy.title}
        </h1>

        <p className="mt-3 text-sm leading-7 text-white/70">
          {copy.desc}
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-lagoon-400 px-6 py-2.5 text-sm font-semibold text-aqua-ink transition-colors hover:bg-lagoon-500"
          >
            {copy.retry}
          </button>

          <Link
            href={`/${locale}`}
            className="px-4 py-2.5 text-sm font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {copy.home}
          </Link>
        </div>
      </div>
    </section>
  );
}