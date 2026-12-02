"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  gsap,
  registerGsap,
  queueRefresh,
  prefersReducedMotion,
} from "@/lib/motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { localeHref, type Locale } from "@/lib/i18n";

interface HomeHeroProps {
  locale: Locale;
}

type Language = Locale;

type Destination = {
  number: string;
  slug: string;
  name: Record<Language, string>;
  country: Record<Language, string>;
  description: Record<Language, string>;
  image: string;
  accent: string;
};

const destinations: Destination[] = [
  {
    number: "01",
    slug: "malaysia",
    name: { ar: "مــــاليــــــــزيــــا", en: "Malaysia", fr: "Malaisie" },
    country: {
      ar: "آسيــــا · جنوب شرق آسيــــا",
      en: "ASIA · SOUTHEAST ASIA",
      fr: "ASIE · ASIE DU SUD-EST",
    },
    description: {
      ar: "حيث تلتقي الطبيعة الاستوائية بسحر المدن الحديثة. رحلة بين الشواطئ الخلابة والغابات الخضراء والتجارب التي لا تُنســــى.",
      en: "Where tropical nature meets the energy of modern cities. Discover beautiful coastlines, lush rainforests and unforgettable experiences.",
      fr: "Là où la nature tropicale rencontre l’énergie des villes modernes. Découvrez de superbes littoraux, des forêts tropicales luxuriantes et des expériences inoubliables.",
    },
    image: "/hero/malaysia.webp",
    accent: "#65D8D0",
  },
  {
    number: "02",
    slug: "bali",
    name: { ar: "بــــــــــــالــــي", en: "Bali", fr: "Bali" },
    country: {
      ar: "إِندونيسيــــا · جزيرة الأحــــلام",
      en: "INDONESIA · ISLAND OF DREAMS",
      fr: "INDONÉSIE · L’ÎLE DES RÊVES",
    },
    description: {
      ar: "مساحات من الهدوء بين حقول الأرز والشلالات والمعابد القديمة. اكتشف جانبًا مختلفًا من جمال الطبيــــعة.",
      en: "A world of calm between emerald rice terraces, hidden waterfalls and ancient temples. Experience nature at its most beautiful.",
      fr: "Un monde de sérénité entre rizières émeraude, cascades secrètes et temples anciens. La nature dans toute sa splendeur.",
    },
    image: "/hero/bali.webp",
    accent: "#B8D99A",
  },
  {
    number: "03",
    slug: "thailand",
    name: { ar: "تــــايــــــــلانــــد", en: "Thailand", fr: "Thaïlande" },
    country: {
      ar: "تايلانــــد · سحر استوائــــي",
      en: "THAILAND · TROPICAL ESCAPE",
      fr: "THAÏLANDE · ÉVASION TROPICALE",
    },
    description: {
      ar: "مياه فيروزِية وجزر ساحرة وثقافة نابضة بالحياة. وجهة تجمع بين المغامرة والاسترخــــاء.",
      en: "Turquoise waters, extraordinary islands and a vibrant culture. A destination that brings adventure and relaxation together.",
      fr: "Des eaux turquoise, des îles extraordinaires et une culture vibrante. Une destination qui allie aventure et détente.",
    },
    image: "/hero/thailand.webp",
    accent: "#75D9E8",
  },
  {
    number: "04",
    slug: "vietnam",
    name: { ar: "فــــيــــــــتــــنــــام", en: "Vietnam", fr: "Vietnam" },
    country: {
      ar: "فيتنــــام · اكتشاف بلا حــــدود",
      en: "VIETNAM · BEYOND THE ORDINARY",
      fr: "VIETNAM · AU-DELÀ DE L’ORDINAIRE",
    },
    description: {
      ar: "مناظر طبيعية مذهلة ومدن مليئة بالحياة وتفاصيل ثقافية فريدة. رحلة مليئة بالمشاهد التي تستحق الاكتشــــاف.",
      en: "Spectacular landscapes, lively cities and a rich cultural identity. A journey filled with places worth discovering.",
      fr: "Des paysages spectaculaires, des villes animées et une riche identité culturelle. Un voyage jalonné de lieux à découvrir.",
    },
    image: "/hero/vietnam.webp",
    accent: "#E9C98C",
  },
  {
    number: "05",
    slug: "indonesia",
    name: {
      ar: "إِنــــدونــــيــــســــيــــا",
      en: "Indonesia",
      fr: "Indonésie",
    },
    country: {
      ar: "إِندونيسيــــا · آلاف الجــــزر",
      en: "INDONESIA · THOUSANDS OF ISLANDS",
      fr: "INDONÉSIE · DES MILLIERS D’ÎLES",
    },
    description: {
      ar: "عالم من الجزر البركانية والشواطئ الهادئة والطبيعة البكر. كل جزيرة تحمل حكاية مختلفة.",
      en: "A world of volcanic islands, quiet beaches and untouched nature. Every island has a story of its own.",
      fr: "Un monde d’îles volcaniques, de plages paisibles et de nature préservée. Chaque île a sa propre histoire.",
    },
    image: "/hero/indonesia.webp",
    accent: "#E8B98C",
  },
  {
    number: "06",
    slug: "singapore",
    name: {
      ar: "ســــنــــغــــافــــورة",
      en: "Singapore",
      fr: "Singapour",
    },
    country: {
      ar: "سنغافــــورة · مدينة المستقبــــل",
      en: "SINGAPORE · CITY OF THE FUTURE",
      fr: "SINGAPOUR · LA VILLE DU FUTUR",
    },
    description: {
      ar: "وجهة عصرية تجمع بين العمارة المبهرة والمساحات الخضراء والتجارب الحضرية الاستثنــــائية.",
      en: "A contemporary destination where striking architecture, lush gardens and extraordinary urban experiences meet.",
      fr: "Une destination contemporaine où se rencontrent architecture audacieuse, jardins luxuriants et expériences urbaines hors du commun.",
    },
    image: "/hero/singapore.webp",
    accent: "#E8C77D",
  },
];

const copy: Record<
  Language,
  {
    explore: string;
    label: string;
    title: string;
  }
> = {
  ar: {
    explore: "اكتشف الوجهة",
    label: "وجهات مختارة",
    title: "مدى للسياحة والسفر — وجهات مختارة في جنوب شرق آسيا",
  },
  en: {
    explore: "EXPLORE DESTINATION",
    label: "SELECTED DESTINATIONS",
    title: "MADA Travel — selected destinations across Southeast Asia",
  },
  fr: {
    explore: "DÉCOUVRIR LA DESTINATION",
    label: "DESTINATIONS SÉLECTIONNÉES",
    title: "MADA Travel — destinations sélectionnées en Asie du Sud-Est",
  },
};

export function HomeHero({ locale }: HomeHeroProps) {
  const desktopRootRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const destinationTriggerRef = useRef<ScrollTrigger | null>(null);
  const lastIndexRef = useRef<number>(0);

  const [activeDestination, setActiveDestination] = useState(0);

  const isArabic = locale === "ar";
  const content = copy[locale];

  const arabicFont = isArabic
    ? { fontFamily: "var(--font-plex-arabic)" }
    : undefined;

  useEffect(() => {
    destinations.forEach((destination) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = destination.image;
    });
  }, []);

  const goToDestination = (index: number) => {
    const clamped = Math.max(0, Math.min(destinations.length - 1, index));
    setActiveDestination(clamped);

    if (window.innerWidth < 768) {
      const track = mobileTrackRef.current;
      if (track) {
        const slideWidth = track.clientWidth;
        const targetLeft = isArabic
          ? -clamped * slideWidth
          : clamped * slideWidth;
        track.scrollTo({
          left: targetLeft,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      }
      return;
    }

    const trigger = destinationTriggerRef.current;
    if (!trigger) return;

    const target = trigger.labelToScroll(`destination-${clamped}`);
    window.scrollTo({
      top: target,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || track.clientWidth === 0) return;

    const rawOffset = isArabic ? Math.abs(track.scrollLeft) : track.scrollLeft;
    const nextIndex = Math.max(
      0,
      Math.min(
        destinations.length - 1,
        Math.round(rawOffset / track.clientWidth)
      )
    );

    if (nextIndex !== activeDestination) {
      setActiveDestination(nextIndex);
    }
  };

  useEffect(() => {
    const root = desktopRootRef.current;
    if (!root) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktop) return;

    registerGsap();
    gsap.registerPlugin(ScrollTrigger, Observer, ScrollToPlugin);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const motion = !prefersReducedMotion();

    const context = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>(".destination-scene");
      if (scenes.length < 2) return;

      const images = scenes
        .map((scene) => scene.querySelector<HTMLElement>(".scene-image"))
        .filter((image): image is HTMLElement => image !== null);

      const contents = scenes
        .map((scene) => scene.querySelector<HTMLElement>(".scene-content"))
        .filter((item): item is HTMLElement => item !== null);

      if (images.length !== scenes.length || contents.length !== scenes.length) {
        return;
      }

      const applyActiveScene = (targetIndex: number) => {
        if (lastIndexRef.current === targetIndex) return;
        lastIndexRef.current = targetIndex;

        scenes.forEach((scene, idx) => {
          const isTarget = idx === targetIndex;
          gsap.set(scene, {
            opacity: isTarget ? 1 : 0,
            visibility: isTarget ? "visible" : "hidden",
            zIndex: isTarget ? 2 : 0,
            pointerEvents: isTarget ? "auto" : "none",
          });
        });

        setActiveDestination(targetIndex);
      };

      lastIndexRef.current = -1;
      gsap.set(scenes, {
        opacity: 0,
        visibility: "hidden",
        zIndex: 0,
        pointerEvents: "none",
        clearProps: "clipPath",
      });
      applyActiveScene(0);

      const total = scenes.length - 1;

      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "mada-destination-scroll",
          trigger: root,
          pin: true,
          pinSpacing: true,
          start: "top top",
          end: () => `+=${root.offsetHeight * total}`,
          scrub: 0.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            const idx =
              self.progress <= 0.001
                ? 0
                : Math.min(
                    scenes.length - 1,
                    Math.max(0, Math.round(self.progress * total))
                  );
            applyActiveScene(idx);
          },
          onUpdate: (self) => {
            const nextIndex = Math.min(
              scenes.length - 1,
              Math.max(0, Math.round(self.progress * total))
            );
            applyActiveScene(nextIndex);
          },
          snap: !motion
            ? undefined
            : {
                snapTo: (value) => {
                  if (total <= 0) return 0;
                  const nearestIndex = Math.round(value * total);
                  return nearestIndex / total;
                },
                directional: false,
                duration: { min: 0.12, max: 0.25 },
                delay: 0,
                ease: "power2.out",
              },
        },
      });

      destinationTriggerRef.current = timeline.scrollTrigger ?? null;
      timeline.addLabel("destination-0", 0);

      for (let i = 1; i < scenes.length; i++) {
        timeline.addLabel(`destination-${i}`, i / total);
      }

      const wrap = wrapRef.current;
      if (motion && wrap) {
        const exit = {
          trigger: wrap,
          start: "bottom bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        };
        gsap.to(root.querySelectorAll(".scene-image-depth"), {
          y: () => window.innerHeight * 0.25,
          scale: 1.025,
          ease: "none",
          scrollTrigger: exit,
        });
        gsap.fromTo(
          root.querySelectorAll(".scene-stage"),
          { y: 0, opacity: 1 },
          {
            y: () => -window.innerHeight * 0.1,
            opacity: 0.2,
            ease: "none",
            immediateRender: false,
            scrollTrigger: exit,
          }
        );
      }

      queueRefresh();
    }, root);

    return () => {
      destinationTriggerRef.current?.kill(true);
      destinationTriggerRef.current = null;
      context.revert();
    };
  }, [isArabic]);

  return (
    <div ref={wrapRef} className="relative w-full bg-mada-navy">
      <h1 className="sr-only">{content.title}</h1>

      <div
        dir={isArabic ? "rtl" : "ltr"}
        aria-label={content.label}
        className="relative w-full overflow-hidden bg-mada-navy text-white md:hidden"
      >
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="flex h-svh min-h-[580px] w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {destinations.map((destination) => {
            const name = destination.name[locale];
            const country = destination.country[locale];
            const description = destination.description[locale];

            return (
              <article
                key={destination.slug}
                className="relative flex h-full w-full shrink-0 snap-center items-center overflow-hidden"
              >
                <div className="absolute inset-0">
                  <Image
                    src={destination.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="100vw"
                    quality={90}
                    priority
                    loading="eager"
                    decoding="sync"
                    className="object-cover object-center"
                  />
                </div>

                {/* تغميق درجة إضافية ليظهر النص الأبيض بوضوح كامل فوق الصور الفاتحة */}
                <div className="pointer-events-none absolute inset-0 bg-mada-navy/55" />
                <div
                  className={`pointer-events-none absolute inset-0 ${
                    isArabic
                      ? "bg-linear-to-l from-mada-navy/95 via-mada-navy/70 to-mada-navy/35"
                      : "bg-linear-to-r from-mada-navy/95 via-mada-navy/70 to-mada-navy/35"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-mada-navy/45 via-transparent to-mada-navy/90" />

                <div
                  className={`relative z-10 w-full px-6 py-20 ${
                    isArabic ? "text-right" : "text-left"
                  }`}
                  style={arabicFont}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className="h-px w-8 shrink-0"
                      style={{ backgroundColor: destination.accent }}
                    />
                    <span
                      dir={isArabic ? "rtl" : "ltr"}
                      className={`text-[11px] font-medium text-white/95 ${
                        isArabic ? "tracking-normal" : "tracking-[0.22em]"
                      }`}
                    >
                      {country}
                    </span>
                  </div>

                  <h2
                    className={`text-white drop-shadow-sm ${
                      isArabic
                        ? "text-[clamp(2.2rem,9vw,3.3rem)] font-medium leading-[1.35]"
                        : "text-4xl font-light leading-[1.18] tracking-tight sm:text-5xl"
                    }`}
                  >
                    {name}
                  </h2>

                  <div
                    className="mt-6 h-0.5 w-14"
                    style={{ backgroundColor: destination.accent }}
                  />

                  <p
                    className={`mt-6 max-w-md text-sm font-normal text-white/95 ${
                      isArabic ? "leading-[2.05]" : "leading-7"
                    }`}
                  >
                    {description}
                  </p>

                  <div className="mt-8">
                    <Link
                      href={localeHref(locale, `/destinations/${destination.slug}`)}
                      className={`group/link inline-flex items-center gap-4 border-b border-white/50 pb-2.5 font-semibold text-white transition-colors duration-300 hover:border-mada-cyan hover:text-mada-cyan ${
                        isArabic ? "text-sm tracking-normal" : "text-xs tracking-[0.18em]"
                      }`}
                    >
                      <span>{content.explore}</span>
                      <span
                        className="text-base transition-transform duration-300 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      >
                        {isArabic ? "←" : "→"}
                      </span>
                    </Link>
                  </div>

                  <div className="mt-9 flex items-center justify-between gap-4">
                    <div
                      aria-hidden="true"
                      className="flex items-center gap-1.5"
                    >
                      {destinations.map((item, itemIndex) => {
                        const isActive = activeDestination === itemIndex;
                        return (
                          <button
                            key={item.slug}
                            type="button"
                            onClick={() => goToDestination(itemIndex)}
                            aria-label={item.name[locale]}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              isActive
                                ? "w-6"
                                : "w-1.5 bg-white/35 hover:bg-white/60"
                            }`}
                            style={
                              isActive
                                ? { backgroundColor: destination.accent }
                                : undefined
                            }
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2" aria-hidden="true">
                      <button
                        type="button"
                        onClick={() => goToDestination(activeDestination - 1)}
                        disabled={activeDestination === 0}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-mada-navy/60 text-xs text-white/80 transition hover:border-white/50 hover:text-white disabled:opacity-30"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="h-3.5 w-3.5"
                        >
                          <path
                            d="M10 3.5L5.5 8L10 12.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => goToDestination(activeDestination + 1)}
                        disabled={activeDestination === destinations.length - 1}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-mada-navy/60 text-xs text-white/80 transition hover:border-white/50 hover:text-white disabled:opacity-30"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="h-3.5 w-3.5"
                        >
                          <path
                            d="M6 3.5L10.5 8L6 12.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <section
        ref={desktopRootRef}
        dir={isArabic ? "rtl" : "ltr"}
        aria-label={content.label}
        className="relative hidden h-screen min-h-135 w-full overflow-hidden bg-mada-navy text-white md:block"
      >
        <nav
          aria-label={content.label}
          className={`absolute top-1/2 z-30 flex -translate-y-1/2 flex-col gap-3.5 ${
            isArabic ? "left-14 right-auto" : "right-14 left-auto"
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 right-auto top-0 h-auto w-px -translate-x-1/2 translate-y-0 bg-white/35"
          />

          {destinations.map((destination, index) => {
            const isActive = activeDestination === index;

            return (
              <button
                key={destination.slug}
                type="button"
                onClick={() => goToDestination(index)}
                aria-label={`${destination.name[locale]} ${destination.number}`}
                aria-current={isActive ? "step" : undefined}
                className="group relative z-10 flex h-6 min-w-6 items-center justify-center outline-none"
              >
                <span
                  dir="ltr"
                  className={`relative z-10 bg-mada-navy px-1 font-mono transition-all duration-500 ${
                    isActive
                      ? "scale-110 text-sm font-semibold tracking-[0.16em] text-mada-gold"
                      : "text-[10px] tracking-[0.12em] text-white/55 group-hover:text-white"
                  }`}
                >
                  {destination.number}
                </span>
              </button>
            );
          })}
        </nav>

        {destinations.map((destination, index) => {
          const name = destination.name[locale];
          const country = destination.country[locale];
          const description = destination.description[locale];

          return (
            <section
              key={destination.slug}
              className="destination-scene group absolute inset-0 isolate flex items-center overflow-hidden"
              style={
                {
                  "--scene-accent": destination.accent,
                  opacity: index === 0 ? 1 : 0,
                  visibility: index === 0 ? "visible" : "hidden",
                  zIndex: index === 0 ? 2 : 0,
                } as React.CSSProperties
              }
            >
              <div className="scene-image absolute inset-0 scale-100">
                <div className="scene-image-depth absolute inset-0">
                  <Image
                    src={destination.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="100vw"
                    quality={85}
                    priority
                    loading="eager"
                    decoding="sync"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div
                className="scene-bg-wash pointer-events-none absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at 70% 45%, ${destination.accent}33 0%, transparent 65%)`,
                }}
              />
              <div
                className="scene-bg-spotlight pointer-events-none absolute -bottom-32 h-144 w-xl rounded-full blur-3xl opacity-20"
                style={{
                  insetInlineStart: "-8rem",
                  background: `radial-gradient(circle, ${destination.accent}44 0%, transparent 72%)`,
                }}
              />
              <div className="absolute inset-0 bg-mada-navy/35" />
              <div className="absolute inset-0 bg-linear-to-b from-mada-navy/40 via-transparent to-mada-navy/90" />
              <div
                className={`absolute inset-0 ${
                  isArabic
                    ? "bg-linear-to-l from-mada-navy/95 via-mada-navy/65 to-transparent"
                    : "bg-linear-to-r from-mada-navy/95 via-mada-navy/65 to-transparent"
                }`}
              />
              <div className="scene-texture pointer-events-none absolute inset-x-0 inset-y-[-12%] opacity-[0.08] bg-[radial-gradient(#fff_0.6px,transparent_0.6px)] bg-size-[5px_5px]" />
              <div className="scene-stage hero-stage-clear relative z-10 mx-auto flex min-h-svh w-full max-w-[1600px] items-center px-6 pb-24 pt-[calc(var(--header-h)+2.5rem)] sm:px-10 md:px-16 md:pt-[calc(var(--header-h)+3rem)] lg:px-20">
                <div
                  className={`scene-content w-full max-w-170 ${
                    isArabic
                      ? "ml-auto mr-0 text-right"
                      : "mr-auto ml-0 text-left"
                  }`}
                  style={arabicFont}
                >
                  <div
                    data-depth="0.35"
                    className="mb-7 flex items-center gap-4"
                  >
                    <span
                      className="h-px w-12 shrink-0"
                      style={{
                        backgroundColor: destination.accent,
                      }}
                    />

                    <span
                      dir={isArabic ? "rtl" : "ltr"}
                      className={`text-[10px] font-medium text-white/75 sm:text-xs ${
                        isArabic ? "tracking-normal" : "tracking-[0.28em]"
                      }`}
                      style={arabicFont}
                    >
                      {country}
                    </span>
                  </div>

                  <h2
                    data-depth="0.6"
                    className={`text-white ${
                      isArabic
                        ? "text-[clamp(3.2rem,7vw,5.8rem)] font-normal leading-[1.35] tracking-normal"
                        : "text-6xl font-light leading-[1.2] tracking-tight sm:text-7xl md:text-8xl lg:text-[110px]"
                    }`}
                    style={arabicFont}
                  >
                    {name}{" "}
                  </h2>

                  <div
                    data-depth="0.85"
                    className="mt-7 h-0.5 w-20"
                    style={{
                      backgroundColor: destination.accent,
                    }}
                  />

                  <p
                    data-depth="1.05"
                    className={`mt-7 max-w-135 text-sm font-light text-white/80 sm:text-base ${
                      isArabic
                        ? "leading-loose sm:leading-[2.1]"
                        : "leading-8 sm:leading-9"
                    }`}
                    style={arabicFont}
                  >
                    {description}
                  </p>

                  <div data-depth="1.3" className="mt-9">
                    <Link
                      href={localeHref(
                        locale,
                        `/destinations/${destination.slug}`,
                      )}
                      className={`group/link inline-flex items-center gap-5 border-b border-white/40 pb-3 font-semibold text-white transition-colors duration-300 hover:border-mada-cyan hover:text-mada-cyan ${
                        isArabic
                          ? "text-sm tracking-normal"
                          : "text-[10px] tracking-[0.2em] sm:text-xs"
                      }`}
                      style={arabicFont}
                    >
                      <span>{content.explore}</span>

                      <span
                        className="text-lg transition-transform duration-300 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      >
                        {isArabic ? "←" : "→"}
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </section>
    </div>
  );
}