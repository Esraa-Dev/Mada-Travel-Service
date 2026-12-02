"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  UsersRound,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { localeHref, type Locale } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/motion";

type Lang = Locale;

export type FeaturedPackage = {
  id: string;
  href: string;
  title: string;
  location: string;
  days: number;
  nights: number;
  travellers: number | null;
  description: string;
  image: string;
  imageAlt: string;
  direct: boolean;
  specialTag?: string;
};

type Copy = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  all: string;
  view: string;
  durationLabel: string;
  nightsLabel: string;
  guestsLabel: string;
  prevSlide: string;
  nextSlide: string;
};

type FeaturedTravelPackagesProps = {
  lang: Lang;
  items: FeaturedPackage[];
};

const AUTO_PLAY_INTERVAL_MS = 4500;

const copy: Record<Lang, Copy> = {
  en: {
    eyebrow: "OUR PROGRAMS",
    title: "Journeys worth",
    accent: "remembering.",
    description:
      "Ready-made programs with every day planned, from Malaysia to Thailand. Open any of them to see the full itinerary.",
    all: "Explore all programs",
    view: "See the program",
    durationLabel: "days",
    nightsLabel: "nights",
    guestsLabel: "travellers",
    prevSlide: "Previous programs",
    nextSlide: "Next programs",
  },
  fr: {
    eyebrow: "NOS CIRCUITS",
    title: "Des voyages",
    accent: "inoubliables.",
    description:
      "Des programmes prêts, avec chaque journée organisée, de la Malaisie à la Thaïlande. Ouvrez-en un pour voir l’itinéraire complet.",
    all: "Voir tous les circuits",
    view: "Voir le circuit",
    durationLabel: "jours",
    nightsLabel: "nuits",
    guestsLabel: "voyageurs",
    prevSlide: "Circuits précédents",
    nextSlide: "Circuits suivants",
  },
  ar: {
    eyebrow: "برامجنا السياحية",
    title: "رحلات تستحق",
    accent: "أن تُعاش.",
    description:
      "برامج جاهزة بكل أيامها، من ماليزيا إلى تايلاند. افتح أي برنامج لترى تفاصيله كاملة.",
    all: "كل البرامج",
    view: "تفاصيل البرنامج",
    durationLabel: "أيام",
    nightsLabel: "ليالٍ",
    guestsLabel: "مسافرون",
    prevSlide: "البرامج السابقة",
    nextSlide: "البرامج التالية",
  },
};

export default function FeaturedTravelPackages({
  lang,
  items,
}: FeaturedTravelPackagesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isPaused, setIsPaused] = useState(false);

  const isArabic = lang === "ar";
  const t = copy[lang];

  const displayItems = useMemo(() => {
    const baliFirst = [...items].sort((a, b) => {
      const aIsBali = a.id.includes("bali") || Boolean(a.specialTag) ? 0 : 1;
      const bIsBali = b.id.includes("bali") || Boolean(b.specialTag) ? 0 : 1;
      return aIsBali - bIsBali;
    });
    return baliFirst;
  }, [items]);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1280) {
        setVisibleCount(4);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const totalSlides = Math.max(1, Math.ceil(displayItems.length / visibleCount));

  useEffect(() => {
    if (slideIndex >= totalSlides) {
      setSlideIndex(0);
    }
  }, [slideIndex, totalSlides]);

  const scrollToSlide = (nextIndex: number) => {
    const clamped = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
    setSlideIndex(clamped);

    const track = trackRef.current;
    if (!track) return;

    const targetScrollLeft = clamped * track.clientWidth * (isArabic ? -1 : 1);
    track.scrollTo({
      left: targetScrollLeft,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    if (isPaused || totalSlides <= 1 || prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => {
        const next = (prev + 1) % totalSlides;
        const track = trackRef.current;
        if (track) {
          track.scrollTo({
            left: next * track.clientWidth * (isArabic ? -1 : 1),
            behavior: "smooth",
          });
        }
        return next;
      });
    }, AUTO_PLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides, isArabic]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;

    const current = Math.round(
      Math.abs(track.scrollLeft) / track.clientWidth,
    );
    const bounded = Math.min(totalSlides - 1, Math.max(0, current));
    if (bounded !== slideIndex) {
      setSlideIndex(bounded);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const build = (factor: number, staggerColumns: boolean) => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-package-card]", section);
      cards.forEach((card, index) => {
        if (card.getBoundingClientRect().top > window.innerHeight * 0.9) {
          gsap.from(card, {
            y: 60,
            autoAlpha: 0,
            duration: 1.1,
            delay: (index % 4) * 0.09,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 92%", once: true },
          });
        }
        if (staggerColumns && index % 2 === 1) {
          gsap.fromTo(
            card,
            { yPercent: 6 * factor },
            {
              yPercent: -6 * factor,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                refreshPriority: -1,
              },
            },
          );
        }
        const image = card.querySelector<HTMLElement>("[data-package-image]");
        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -7 * factor },
            {
              yPercent: 7 * factor,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                refreshPriority: -1,
              },
            },
          );
        }
      });
    };
    mm.add("(min-width: 1280px)", () => build(1, true));
    mm.add("(min-width: 640px) and (max-width: 1279px)", () => build(0.8, false));
    mm.add("(max-width: 639px)", () => build(0.5, false));
    return () => mm.revert();
  }, []);

  const visibleItems = useMemo(() => {
    if (displayItems.length <= visibleCount) return displayItems;
    return Array.from({ length: visibleCount }, (_, offset) => {
      const itemIndex = (slideIndex * visibleCount + offset) % displayItems.length;
      return {
        ...displayItems[itemIndex],
        id: `${displayItems[itemIndex].id}-${slideIndex}-${offset}`,
      };
    });
  }, [displayItems, slideIndex, visibleCount]);

  return (
    <section
      ref={sectionRef}
      dir={isArabic ? "rtl" : "ltr"}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-sand py-[clamp(5.5rem,9vw,9rem)] text-ink-900"
    >
      <div className="shell relative">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="meta inline-flex items-center gap-2.5 text-gold-deep">
              <span className="h-px w-6 bg-mada-gold" aria-hidden="true" />
              {t.eyebrow}
            </span>

            <h2 className="display-m mt-4 text-ink-900">
              {t.title}{" "}
              <span className="text-lagoon-700">{t.accent}</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate sm:text-base">
              {t.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {totalSlides > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(slideIndex - 1)}
                  aria-label={t.prevSlide}
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-card-line bg-white text-ink-900 shadow-xs transition-colors hover:border-lagoon-500 hover:bg-card"
                >
                  {isArabic ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(slideIndex + 1)}
                  aria-label={t.nextSlide}
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-card-line bg-white text-ink-900 shadow-xs transition-colors hover:border-lagoon-500 hover:bg-card"
                >
                  {isArabic ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                </button>
              </div>
            )}

            <Link
              href={localeHref(lang, "/packages")}
              className="group inline-flex w-fit items-center gap-2.5 border-b border-mada-gold pb-1.5 text-sm font-semibold text-mada-navy transition-colors hover:text-mada-cyan"
            >
              {t.all}
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              />
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7 xl:pb-10"
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              data-package-card
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_50px_-28px_rgba(3,25,52,0.35)] ring-1 ring-ink-900/5 transition-shadow duration-500 hover:shadow-[0_34px_70px_-30px_rgba(3,25,52,0.5)] xl:even:mt-16"
            >
              <div className="relative h-[280px] overflow-hidden sm:h-[320px]">
                <div
                  data-package-image
                  className="absolute inset-x-0 -top-[9%] h-[118%] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    quality={70}
                    className="object-cover"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/5 to-transparent" />

                {item.specialTag && (
                  <span className="absolute end-4 top-4 z-10  inline-flex items-center gap-2 rounded-full border border-cyan-500/40 text-white bg-cyan-700 px-3 py-1 text-xs font-bold text-ink-950 shadow-sm">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    </span>
                    <span>{item.specialTag}</span>
                  </span>
                )}

                <span className="absolute bottom-4 start-4 rounded-full bg-mada-navy/60 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-md">
                  {item.location}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold leading-snug tracking-tight text-ink-900">
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-lagoon-800"
                  >
                    {item.title}
                  </Link>
                </h3>

                <p className="mt-2.5 line-clamp-3 min-h-[72px] text-sm leading-6 text-slate">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-4 text-xs font-medium text-slate">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={15} className="text-mada-gold" />
                    {item.days} {t.durationLabel} / {item.nights} {t.nightsLabel}
                  </span>

                  {item.travellers != null && (
                    <span className="inline-flex items-center gap-2">
                      <UsersRound size={15} className="text-mada-cyan" />
                      {item.travellers} {t.guestsLabel}
                    </span>
                  )}
                </div>

                <Link
                  href={item.href}
                  className="group/button relative mt-6 inline-flex min-h-12 w-full items-center justify-between rounded-full bg-steel px-5 text-xs font-semibold text-white transition-all duration-300 hover:bg-steel-hover"
                >
                  <span>{t.view}</span>

                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 transition-colors duration-300 group-hover/button:bg-lagoon-400 group-hover/button:text-aqua-ink">
                    <ArrowUpRight
                      size={15}
                      strokeWidth={2.2}
                      className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 rtl:group-hover/button:-translate-x-0.5"
                    />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {totalSlides > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            {Array.from({ length: totalSlides }).map((_, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`${idx + 1}`}
                  aria-current={active ? "true" : undefined}
                  className={`h-2.5 cursor-pointer rounded-full transition-all ${
                    active
                      ? "w-8 bg-lagoon-800"
                      : "w-2.5 bg-ink-900/20 hover:bg-ink-900/40"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}