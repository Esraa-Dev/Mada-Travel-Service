import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-svh items-center justify-center bg-mada-navy px-6 py-24 text-white">
      <div className="w-full max-w-xl text-center">
        <p className="num text-xs font-semibold tracking-[0.28em] text-mada-gold">
          404
        </p>

        <h1 className="mt-4 tracking-tight">
          <span
            lang="ar"
            dir="rtl"
            className="block text-3xl font-semibold text-white sm:text-5xl"
          >
            هذه الصفحة غير موجودة
          </span>
          <span
            lang="en"
            dir="ltr"
            className="mt-4 block text-lg font-light text-white/75 sm:text-xl"
          >
            This page doesn’t exist
          </span>
          <span
            lang="fr"
            dir="ltr"
            className="mt-1.5 block text-lg font-light text-white/75 sm:text-xl"
          >
            Cette page n’existe pas
          </span>
        </h1>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/ar"
            className="rounded-full bg-mada-cyan px-6 py-2.5 text-sm font-semibold text-aqua-ink transition-colors hover:opacity-90"
          >
            الرئيسية
          </Link>
          <Link
            href="/en"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:border-white/35 hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/fr"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:border-white/35 hover:text-white"
          >
            Accueil
          </Link>
        </div>
      </div>
    </section>
  );
}