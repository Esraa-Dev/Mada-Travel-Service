"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/motion";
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
  const rootRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const destinationTriggerRef = useRef<ScrollTrigger | null>(null);
  const stepToRef = useRef<((index: number) => void) | null>(null);

  const [activeDestination, setActiveDestination] = useState(0);

  const isArabic = locale === "ar";
  const content = copy[locale];

  const arabicFont = isArabic
    ? { fontFamily: "var(--font-plex-arabic)" }
    : undefined;

  const goToDestination = (index: number) => {
    const trigger = destinationTriggerRef.current;

    if (!trigger) return;

    if (stepToRef.current) {
      stepToRef.current(index);
      return;
    }

    const target = trigger.labelToScroll(`destination-${index}`);

    window.scrollTo({
      top: target,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    registerGsap();
    gsap.registerPlugin(ScrollTrigger, Observer, ScrollToPlugin);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const touchMode =
      window.matchMedia("(pointer: coarse)").matches && !prefersReducedMotion();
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

      const syncScenesToIndex = (targetIndex: number) => {
        scenes.forEach((scene, idx) => {
          const isTarget = idx === targetIndex;
          gsap.set(scene, {
            opacity: isTarget ? 1 : 0,
            visibility: isTarget ? "visible" : "hidden",
            zIndex: isTarget ? 2 : 0,
          });
        });
      };

      gsap.set(scenes, {
        opacity: 0,
        visibility: "hidden",
        zIndex: 0,
        clearProps: "clipPath",
      });

      gsap.set(scenes[0], {
        opacity: 1,
        visibility: "visible",
        zIndex: 2,
      });

      gsap.set(images, { scale: 1, yPercent: 0 });
      gsap.set(images[0], { scale: 1, yPercent: 0 });
      gsap.set(
        scenes.map((scene) => scene.querySelector(".scene-texture")).filter(Boolean),
        { yPercent: 0, xPercent: 0, opacity: 0.08 }
      );
      gsap.set(
        scenes.map((scene) => scene.querySelector(".scene-bg-wash")).filter(Boolean),
        { opacity: 0.18 }
      );
      gsap.set(
        scenes.map((scene) => scene.querySelector(".scene-bg-spotlight")).filter(Boolean),
        { opacity: 0.22, xPercent: 0, yPercent: 0, scale: 1 }
      );
      gsap.set(root.querySelectorAll("[data-depth]"), { y: 0 });

      const total = scenes.length - 1;

      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "mada-destination-scroll",
          trigger: root,
          pin: true,
          pinSpacing: true,
          start: "top top",
          end: () => `+=${root.offsetHeight * total}`,
          scrub: touchMode ? 0.2 : 0.2,
          anticipatePin: touchMode ? 0 : 1,
          invalidateOnRefresh: true,

          onRefresh: (self) => {
            const idx =
              self.progress <= 0.001
                ? 0
                : Math.min(
                    scenes.length - 1,
                    Math.max(0, Math.round(self.progress * total))
                  );
            syncScenesToIndex(idx);
            setActiveDestination(idx);
          },

          onUpdate: (self) => {
            const nextIndex = Math.min(
              scenes.length - 1,
              Math.max(0, Math.round(self.progress * total))
            );

            syncScenesToIndex(nextIndex);
            setActiveDestination((current) =>
              current === nextIndex ? current : nextIndex
            );
          },

          snap:
            !motion || touchMode
              ? undefined
              : {
                  snapTo: (value) => {
                    if (total <= 0) return 0;
                    const nearestIndex = Math.round(value * total);
                    return nearestIndex / total;
                  },
                  directional: false,
                  duration: {
                    min: 0.2,
                    max: 0.35,
                  },
                  delay: 0,
                  ease: "power2.out",
                },
        },
      });

      destinationTriggerRef.current = timeline.scrollTrigger ?? null;

      timeline.addLabel("destination-0", 0);

      if (motion) {
        timeline.to(
          images[0],
          {
            scale: 1,
            yPercent: -2.2,
            duration: 0.85,
            ease: "none",
          },
          0
        );
      } else {
        gsap.set(images, { scale: 1 });
      }

      const amp = () => (window.innerWidth < 768 ? 0.6 : 1);
      const layers = scenes.map((scene) =>
        gsap.utils.toArray<HTMLElement>("[data-depth]", scene)
      );
      const textures = scenes.map((scene) =>
        scene.querySelector<HTMLElement>(".scene-texture")
      );
      const washes = scenes.map((scene) =>
        scene.querySelector<HTMLElement>(".scene-bg-wash")
      );
      const spotlights = scenes.map((scene) =>
        scene.querySelector<HTMLElement>(".scene-bg-spotlight")
      );
      const depth = (el: HTMLElement) => Number(el.dataset.depth) || 0;

      for (let i = 0; i < scenes.length - 1; i++) {
        if (!motion) break;
        timeline.to(images[i], { yPercent: -2.5, duration: 0.5, ease: "none" }, i);
        layers[i].forEach((el) =>
          timeline.to(
            el,
            { y: () => -depth(el) * 20 * amp(), duration: 0.5, ease: "none" },
            i
          )
        );
        if (textures[i]) {
          timeline.to(
            textures[i],
            {
              yPercent: -3,
              xPercent: isArabic ? -2 : 2,
              opacity: 0.16,
              duration: 0.5,
              ease: "none",
            },
            i
          );
        }
        if (washes[i]) {
          timeline.to(washes[i], { opacity: 0.52, duration: 0.5, ease: "none" }, i);
        }
        if (spotlights[i]) {
          timeline.to(
            spotlights[i],
            {
              opacity: 0.45,
              scale: 1.18,
              xPercent: isArabic ? -8 : 8,
              yPercent: -6,
              duration: 0.5,
              ease: "none",
            },
            i
          );
        }
      }

      for (let i = 1; i < scenes.length; i++) {
        const previous = scenes[i - 1];
        const current = scenes[i];
        const switchPoint = i - 0.5;

        timeline
          .set(previous, { opacity: 0, visibility: "hidden", zIndex: 0 }, switchPoint)
          .set(current, { opacity: 1, visibility: "visible", zIndex: 2 }, switchPoint);

        if (motion) {
          timeline.fromTo(
            images[i],
            { scale: 1.04, yPercent: 2 },
            {
              scale: 1,
              yPercent: -1.2,
              duration: 0.5,
              ease: "none",
            },
            switchPoint
          );

          if (textures[i]) {
            timeline.fromTo(
              textures[i],
              { yPercent: 2.5, xPercent: isArabic ? 2 : -2, opacity: 0.08 },
              { yPercent: 0, xPercent: 0, opacity: 0.14, duration: 0.5, ease: "none" },
              switchPoint
            );
          }

          if (washes[i]) {
            timeline.fromTo(
              washes[i],
              { opacity: 0.16 },
              { opacity: 0.44, duration: 0.5, ease: "none" },
              switchPoint
            );
          }

          if (spotlights[i]) {
            timeline.fromTo(
              spotlights[i],
              { opacity: 0.18, scale: 0.96, xPercent: 0, yPercent: 4 },
              {
                opacity: 0.42,
                scale: 1.14,
                xPercent: isArabic ? -6 : 6,
                yPercent: -4,
                duration: 0.5,
                ease: "none",
              },
              switchPoint
            );
          }
        } else {
          gsap.set(images[i], { scale: 1, yPercent: 0 });
        }

        timeline.addLabel(`destination-${i}`, i);
      }

      const trigger = timeline.scrollTrigger;
      if (touchMode && trigger) {
        let index = 0;
        let animating = false;
        const last = scenes.length - 1;
        const glide = (y: number, done?: () => void) => {
          animating = true;
          gsap.to(window, {
            scrollTo: { y, autoKill: false },
            duration: 0.7,
            ease: "power2.inOut",
            overwrite: true,
            onComplete: () => {
              animating = false;
              done?.();
            },
          });
        };
        const stepTo = (next: number) => {
          if (next < 0) return;
          if (next > last) {
            glide(trigger.end + root.offsetHeight, () => observer.disable());
            return;
          }
          index = next;
          syncScenesToIndex(next);
          setActiveDestination(next);
          glide(trigger.labelToScroll(`destination-${next}`));
        };
        const observer = Observer.create({
          target: window,
          type: "touch",
          tolerance: 14,
          preventDefault: true,
          allowClicks: true,
          onUp: () => !animating && stepTo(index + 1),
          onDown: () => !animating && stepTo(index - 1),
        });
        const sync = () => {
          index = Math.min(last, Math.max(0, Math.round(trigger.progress * last)));
          syncScenesToIndex(index);
        };
        const engage = () => {
          sync();
          observer.enable();
          const y = trigger.labelToScroll(`destination-${index}`);
          if (Math.abs(window.scrollY - y) > 2) glide(y);
        };
        observer.disable();
        ScrollTrigger.create({
          trigger: root,
          start: () => trigger.start,
          end: () => trigger.end,
          onEnter: () => !animating && engage(),
          onEnterBack: () => !animating && engage(),
          onLeave: () => !animating && observer.disable(),
          onLeaveBack: () => !animating && observer.disable(),
        });
        if (window.scrollY <= trigger.end) {
          sync();
          observer.enable();
        }
        stepToRef.current = (target: number) => {
          if (animating) return;
          observer.enable();
          stepTo(target);
        };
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
          y: () => window.innerHeight * 0.25 * amp(),
          scale: 1.025,
          ease: "none",
          scrollTrigger: exit,
        });
        gsap.fromTo(
          root.querySelectorAll(".scene-stage"),
          { y: 0, opacity: 1 },
          {
            y: () => -window.innerHeight * 0.1 * amp(),
            opacity: 0.2,
            ease: "none",
            immediateRender: false,
            scrollTrigger: exit,
          }
        );
      }
    }, root);

    return () => {
      stepToRef.current = null;
      destinationTriggerRef.current?.kill(true);
      destinationTriggerRef.current = null;
      context.revert();
    };
  }, [isArabic]);

  return (
    <div ref={wrapRef} className="relative w-full bg-mada-navy">
      <section
        ref={rootRef}
        dir={isArabic ? "rtl" : "ltr"}
        aria-label={content.label}
        className="relative h-screen min-h-135 w-full overflow-hidden bg-mada-navy text-white"
      >
        <h1 className="sr-only">{content.title}</h1>

        <nav
          aria-label={content.label}
          className={`absolute bottom-[calc(2rem+100lvh-100svh)] left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:flex-col md:gap-3.5 ${
            isArabic ? "md:left-14 md:right-auto" : "md:right-14 md:left-auto"
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-1/2 h-px bg-white/35 md:bottom-0 md:left-1/2 md:right-auto md:top-0 md:h-auto md:w-px md:-translate-x-1/2 md:translate-y-0"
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
                className="group relative z-10 flex h-7 min-w-7 items-center justify-center outline-none md:h-6 md:min-w-6"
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
                    sizes="100vw"
                    priority={index === 0}
                    loading={index === 0 ? undefined : "eager"}
                    fetchPriority={index === 0 ? undefined : "low"}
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
              <div className="absolute inset-0 bg-mada-navy/25" />
              <div className="absolute inset-0 bg-linear-to-b from-mada-navy/35 via-transparent to-mada-navy/85" />
              <div
                className={`absolute inset-0 ${
                  isArabic
                    ? "bg-linear-to-l from-mada-navy/90 via-mada-navy/55 to-transparent"
                    : "bg-linear-to-r from-mada-navy/90 via-mada-navy/55 to-transparent"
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