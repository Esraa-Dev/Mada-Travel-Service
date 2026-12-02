"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { localeHref, type Locale } from "@/lib/i18n";

interface BaliOfferModalProps {
  locale: Locale;
}

const AUTO_OPEN_DELAY_MS = 6000;

const copy: Record<
  Locale,
  {
    badge: string;
    headline: string;
    subtitle: string;
    infoLine: string;
    viewDetails: string;
    bookNow: string;
    closeAria: string;
  }
> = {
  ar: {
    badge: "بالي · عرض خاص",
    headline: "10 أيام / 9 ليالي",
    subtitle: "عرض بالي لشخصين بإقامة فندقية مختارة وجولات خاصة.",
    infoLine: "شخصين · 10 أيام / 9 ليالي",
    viewDetails: "تفاصيل البرنامج",
    bookNow: "احجز الآن",
    closeAria: "إغلاق النافذة",
  },
  en: {
    badge: "BALI · SPECIAL OFFER",
    headline: "10 Days / 9 Nights",
    subtitle: "Curated Bali offer for two with selected hotels and private tours.",
    infoLine: "2 Guests · 10 Days / 9 Nights",
    viewDetails: "See the program",
    bookNow: "Book Now",
    closeAria: "Close modal",
  },
  fr: {
    badge: "BALI · OFFRE SPÉCIALE",
    headline: "10 Jours / 9 Nuits",
    subtitle: "Offre Bali pour deux avec hôtels sélectionnés et visites privées.",
    infoLine: "2 Personnes · 10 Jours / 9 Nuits",
    viewDetails: "Voir le circuit",
    bookNow: "Réserver",
    closeAria: "Fermer la fenêtre",
  },
};

export function BaliOfferModal({ locale }: BaliOfferModalProps) {
  const [open, setOpen] = useState(false);
  const dismissedRef = useRef(false);
  const isArabic = locale === "ar";
  const t = copy[locale];

  const handleClose = () => {
    dismissedRef.current = true;
    setOpen(false);
  };

  useEffect(() => {
    if (dismissedRef.current) return;

    const timer = window.setTimeout(() => {
      if (!dismissedRef.current) {
        setOpen(true);
      }
    }, AUTO_OPEN_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bali-split-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/65 p-4 backdrop-blur-xs sm:p-6"
      onClick={handleClose}
    >
      <div
        className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl border border-card-line bg-white text-ink-900 shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label={t.closeAria}
          className="absolute top-4 end-4 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-lg text-slate transition-colors hover:bg-paper hover:text-ink-900"
        >
          ×
        </button>

        <div className="relative min-h-56 w-full bg-ink-900 sm:min-h-72 md:min-h-104">
          <Image
            src="/hero/bali.webp"
            alt={t.infoLine}
            fill
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col justify-center bg-white px-7 py-10 sm:px-10 md:py-12">
          <span className="meta text-gold-800">{t.badge}</span>

          <h2
            id="bali-split-modal-title"
            className="num mt-3 text-3xl font-light tracking-tight text-ink-900 sm:text-4xl"
          >
            {t.headline}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate">
            {t.subtitle}
          </p>

          <p className="num mt-2 text-xs font-semibold text-lagoon-800">
            {t.infoLine}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={localeHref(locale, "/packages/bali-special-offer-10-days")}
              onClick={handleClose}
              className="flex-1 rounded-lg border border-line bg-paper px-5 py-3 text-center text-xs font-semibold text-ink-900 transition-colors hover:bg-card sm:text-sm"
            >
              {t.viewDetails}
            </Link>

            <Link
              href={localeHref(locale, "/build-trip")}
              onClick={handleClose}
              className="flex-1 rounded-lg bg-steel px-5 py-3 text-center text-xs font-semibold text-white transition-colors hover:bg-steel-hover sm:text-sm"
            >
              {t.bookNow}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}