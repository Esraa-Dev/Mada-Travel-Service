"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/motion";
import { useGSAP } from "@gsap/react";

type Lang = Locale;

export type TravelerTestimonial = {
  id: string;
  quote: string;
  author: string;
  trip: string;
  portrait?: string;
};

type TravelerTestimonialsProps = {
  lang: Lang;
  items: TravelerTestimonial[];
};

const AUTO_ADVANCE_MS = 6000;

const copy = {
  ar: {
    eyebrow: "آراء عملائنا",
    title: "لحظات تبقى",
    accent: "بعد الرحلة.",
    description:
      "تجارب مسافرين اختاروا مدى لتنظيم رحلاتهم في ماليزيا وجنوب شرق آسيا.",
    journey: "الوجهة",
    section: "آراء العملاء",
    prev: "السابق",
    next: "التالي",
  },
  en: {
    eyebrow: "Client reviews",
    title: "Moments that stay",
    accent: "long after.",
    description:
      "Experiences from travelers who chose MADA to organize their trips across Malaysia and Southeast Asia.",
    journey: "Destination",
    section: "Client testimonials",
    prev: "Previous",
    next: "Next",
  },
  fr: {
    eyebrow: "Avis de nos clients",
    title: "Des moments qui restent",
    accent: "bien après.",
    description:
      "Les retours des voyageurs qui ont fait confiance à MADA pour organiser leur séjour en Asie du Sud-Est.",
    journey: "Destination",
    section: "Avis clients",
    prev: "Précédent",
    next: "Suivant",
  },
} satisfies Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
    journey: string;
    section: string;
    prev: string;
    next: string;
  }
>;

const QUOTES: Record<Lang, [string, string]> = {
  ar: ["«", "»"],
  en: ["“", "”"],
  fr: ["«\u00a0", "\u00a0»"],
};

export default function TravelerTestimonials({
  lang,
  items,
}: TravelerTestimonialsProps) {
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const avatarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [connector, setConnector] = useState<{
    width: number;
    height: number;
    d: string;
  }>({ width: 0, height: 0, d: "" });

  const t = copy[lang];
  const isArabic = lang === "ar";
  const featured = items[active];

  useEffect(() => {
    if (active >= items.length) {
      setActive(0);
    }
  }, [active, items.length]);

  useEffect(() => {
    if (items.length <= 1 || paused || prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  const computeConnectorPath = useCallback(() => {
    const container = timelineRef.current;
    if (!container || items.length < 2) {
      setConnector({ width: 0, height: 0, d: "" });
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const centers = items
      .map((_, index) => avatarRefs.current[index])
      .filter((el): el is HTMLDivElement => Boolean(el))
      .map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2,
        };
      });

    if (centers.length < 2) {
      setConnector({ width: 0, height: 0, d: "" });
      return;
    }

    const ordered = [...centers].sort((a, b) => a.x - b.x);
    let pathD = `M ${ordered[0].x.toFixed(1)} ${ordered[0].y.toFixed(1)}`;

    for (let i = 1; i < ordered.length; i++) {
      const prev = ordered[i - 1];
      const curr = ordered[i];
      const midX = ((prev.x + curr.x) / 2).toFixed(1);
      const waveOffset = i % 2 === 1 ? -14 : 14;
      const ctrlY = (((prev.y + curr.y) / 2) + waveOffset).toFixed(1);
      pathD += ` Q ${midX} ${ctrlY}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }

    setConnector({
      width: Math.max(0, Math.round(containerRect.width)),
      height: Math.max(0, Math.round(containerRect.height)),
      d: pathD,
    });
  }, [items]);

  useLayoutEffect(() => {
    computeConnectorPath();
  }, [computeConnectorPath, lang, active]);

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      computeConnectorPath();
    });

    observer.observe(container);
    window.addEventListener("resize", computeConnectorPath);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeConnectorPath);
    };
  }, [computeConnectorPath]);

  useGSAP(
    () => {
      registerGsap();
      if (prefersReducedMotion()) return;

      const root = rootRef.current;
      if (!root) return;

      gsap.fromTo(
        "[data-testimonial-header]",
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 82%",
            once: true,
          },
        },
      );
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = contentRef.current;
      if (!el) return;

      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 15 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
        },
      );
    },
    { scope: contentRef, dependencies: [active] },
  );

  if (!featured) return null;

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActive((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      ref={rootRef}
      id="traveler-stories"
      dir={isArabic ? "rtl" : "ltr"}
      lang={lang}
      className="relative overflow-hidden bg-mist py-[clamp(5.5rem,9vw,8.75rem)] font-sans text-mada-navy"
      aria-label={t.section}
    >
      <div className="shell">
        <header
          data-testimonial-header
          className="flex flex-col items-start text-start"
        >
          <span className="meta inline-flex items-center gap-2.5 text-gold-deep">
            <span className="h-px w-6 bg-mada-gold" aria-hidden="true" />
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.12] tracking-tight text-mada-navy">
            {t.title}{" "}
            <span className="text-cyan-ribbon">{t.accent}</span>
          </h2>

          <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-slate md:text-base">
            {t.description}
          </p>
        </header>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="relative mx-auto mt-14 w-full md:mt-20"
        >
          <div
            ref={timelineRef}
            className="relative flex items-center justify-center py-6"
          >
            {connector.width > 0 && connector.d && (
              <svg
                aria-hidden="true"
                width={connector.width}
                height={connector.height}
                viewBox={`0 0 ${connector.width} ${connector.height}`}
                fill="none"
                className="pointer-events-none absolute inset-0 z-0"
              >
                <path
                  d={connector.d}
                  stroke="var(--color-mada-gold)"
                  strokeWidth="2.25"
                  strokeDasharray="8 8"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </svg>
            )}

            <div className="relative z-10 flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-7 sm:gap-x-9 md:justify-between md:gap-x-5">
              {items.map((item, idx) => {
                const isSelected = idx === active;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-pressed={isSelected}
                    className={`group flex w-[78px] flex-col items-center transition-all duration-300 sm:w-[92px] ${
                      isSelected
                        ? "-translate-y-2 scale-110"
                        : "opacity-80 hover:-translate-y-1 hover:scale-105 hover:opacity-100"
                    }`}
                  >
                    <div
                      ref={(el) => {
                        avatarRefs.current[idx] = el;
                      }}
                      className={`relative size-16 shrink-0 overflow-hidden rounded-full bg-white shadow-[0_12px_30px_-10px_rgba(3,25,52,0.25)] transition-all duration-300 sm:size-20 ${
                        isSelected
                          ? "ring-4 ring-mada-gold ring-offset-2 ring-offset-mist"
                          : "ring-2 ring-white/90 group-hover:ring-mada-cyan"
                      }`}
                    >
                      {item.portrait ? (
                        <Image
                          src={item.portrait}
                          alt=""
                          fill
                          unoptimized
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="flex size-full items-center justify-center text-xl font-semibold text-mada-navy">
                          {item.author.charAt(0)}
                        </span>
                      )}
                    </div>

                    <span
                      className={`mt-3 w-fit whitespace-nowrap rounded-full px-3 py-1 text-[11px] transition-colors sm:text-xs ${
                        isSelected
                          ? "bg-steel font-semibold text-white shadow-xs"
                          : "bg-white/75 font-medium text-slate"
                      }`}
                    >
                      {item.author}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 flex w-full items-stretch gap-2 sm:gap-5">
            {items.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.prev}
                className="grid size-10 shrink-0 self-center place-items-center rounded-full bg-white text-mada-navy shadow-sm transition-all duration-300 hover:bg-steel hover:text-white sm:size-12"
              >
                {isArabic ? (
                  <ChevronRight size={20} />
                ) : (
                  <ChevronLeft size={20} />
                )}
              </button>
            )}

            <div ref={contentRef} className="min-w-0 flex-1">
              <article className="relative flex min-h-[260px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-white px-5 py-9 text-center shadow-[0_22px_55px_-25px_rgba(3,25,52,0.22)] sm:px-10 sm:py-12 md:min-h-[280px] md:px-16">
                <div className="mb-5 flex items-center justify-center gap-2">
                  <span className="size-2 shrink-0 rounded-full bg-mada-gold" />

                  <span className="text-xs font-semibold uppercase tracking-wider text-cyan-deep">
                    {t.journey}: {featured.trip}
                  </span>
                </div>

                <blockquote className="mx-auto w-full max-w-4xl text-base font-medium leading-[1.9] text-mada-navy sm:text-lg md:text-xl">
                  <span className="me-1 font-semibold text-mada-gold">
                    {QUOTES[lang][0]}
                  </span>

                  {featured.quote}

                  <span className="ms-1 font-semibold text-mada-gold">
                    {QUOTES[lang][1]}
                  </span>
                </blockquote>

                {items.length > 1 && (
                  <div className="mt-7 flex items-center justify-center gap-1.5">
                    {items.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActive(idx)}
                        aria-label={`${idx + 1} / ${items.length}`}
                        aria-pressed={idx === active}
                        className="group/dot grid h-6 min-w-6 place-items-center"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all duration-300 ${
                            idx === active
                              ? "w-8 bg-mada-gold"
                              : "w-2 bg-mada-navy/15 group-hover/dot:bg-mada-cyan"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.next}
                className="grid size-10 shrink-0 self-center place-items-center rounded-full bg-white text-mada-navy shadow-sm transition-all duration-300 hover:bg-steel hover:text-white sm:size-12"
              >
                {isArabic ? (
                  <ChevronLeft size={20} />
                ) : (
                  <ChevronRight size={20} />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}