"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Building2,
  CarFront,
  PlaneTakeoff,
  Route,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { localeHref, type Locale } from "@/lib/i18n";

type Lang = Locale;

type WhyChooseMadaProps = {
  lang: Lang;
};

type CardTheme = "cyan" | "gold";

const copy = {
  ar: {
    eyebrow: "ما يميّز مدى",
    title: "لماذا تختار",
    accent: "مدى؟",
    lead: "نرتّب رحلتك من أول رسالة حتى عودتك، ونبقى معك بالعربية في كل خطوة.",
    items: [
      {
        number: "01",
        title: "تشغيل مباشر في ماليزيا",
        description: "فريق مدى ينفّذ رحلات ماليزيا بنفسه على أرض الواقع، فتعرف من يتابع رحلتك يوماً بيوم.",
        icon: Route,
        theme: "gold" as CardTheme,
        tiltClass: "md:-rotate-[1.75deg] md:-translate-y-3",
      },
      {
        number: "02",
        title: "حجوزات نتولاها مباشرة",
        description: "نحجز الفنادق وتذاكر الطيران مباشرة، ونرتّبها على مواعيدك وميزانيتك.",
        icon: PlaneTakeoff,
        theme: "cyan" as CardTheme,
        tiltClass: "md:rotate-[1.75deg] md:translate-y-7",
      },
      {
        number: "03",
        title: "خيارات إقامة بأسعار تنافسية",
        description: "تعاقدات مباشرة مع الفنادق تمنحك خيارات إقامة بأسعار تنافسية، مع متابعة تقييمات النزلاء بعد كل إقامة.",
        icon: Building2,
        theme: "cyan" as CardTheme,
        tiltClass: "md:rotate-[1.5deg] md:-translate-y-2",
      },
      {
        number: "04",
        title: "تنقّل يناسب احتياجك",
        description: "سيارات عادية حتى 7 ركاب، وسيارات VIP حتى 10، وفانات حتى 14، وحافلات حتى 44 راكباً.",
        icon: CarFront,
        theme: "gold" as CardTheme,
        tiltClass: "md:-rotate-[1.5deg] md:translate-y-8",
      },
    ],
    cta: "تحدّث مع فريق مدى",
  },

  en: {
    eyebrow: "THE MADA DIFFERENCE",
    title: "Why choose",
    accent: "MADA?",
    lead: "We arrange your trip from the first message until you fly home, with Arabic-speaking support at every step.",
    items: [
      {
        number: "01",
        title: "Direct operations in Malaysia",
        description: "Our own team runs our Malaysia trips on the ground, so you always know who is looking after you.",
        icon: Route,
        theme: "gold" as CardTheme,
        tiltClass: "md:-rotate-[1.75deg] md:-translate-y-3",
      },
      {
        number: "02",
        title: "Reservations handled directly",
        description: "We book hotels and flights directly and fit them around your dates and budget.",
        icon: PlaneTakeoff,
        theme: "cyan" as CardTheme,
        tiltClass: "md:rotate-[1.75deg] md:translate-y-7",
      },
      {
        number: "03",
        title: "Competitive accommodation",
        description: "Direct hotel contracts give you competitive rates, and we follow up on guest feedback after every stay.",
        icon: Building2,
        theme: "cyan" as CardTheme,
        tiltClass: "md:rotate-[1.5deg] md:-translate-y-2",
      },
      {
        number: "04",
        title: "Tailored transportation",
        description: "Regular cars for up to 7, VIP vehicles for up to 10, vans for up to 14 and buses for up to 44 passengers.",
        icon: CarFront,
        theme: "gold" as CardTheme,
        tiltClass: "md:-rotate-[1.5deg] md:translate-y-8",
      },
    ],
    cta: "Talk to the MADA team",
  },

  fr: {
    eyebrow: "LA DIFFÉRENCE MADA",
    title: "Pourquoi choisir",
    accent: "MADA ?",
    lead: "Nous organisons votre voyage du premier message jusqu’à votre retour, avec une assistance en arabe à chaque étape.",
    items: [
      {
        number: "01",
        title: "Opérations directes en Malaisie",
        description: "Notre propre équipe assure nos voyages en Malaisie sur place : vous savez toujours qui s’occupe de vous.",
        icon: Route,
        theme: "gold" as CardTheme,
        tiltClass: "md:-rotate-[1.75deg] md:-translate-y-3",
      },
      {
        number: "02",
        title: "Réservations gérées en direct",
        description: "Nous réservons directement hôtels et vols, selon vos dates et votre budget.",
        icon: PlaneTakeoff,
        theme: "cyan" as CardTheme,
        tiltClass: "md:rotate-[1.75deg] md:translate-y-7",
      },
      {
        number: "03",
        title: "Hébergements compétitifs",
        description: "Des contrats directs avec les hôtels pour des tarifs compétitifs, et un suivi des avis des voyageurs après chaque séjour.",
        icon: Building2,
        theme: "cyan" as CardTheme,
        tiltClass: "md:rotate-[1.5deg] md:-translate-y-2",
      },
      {
        number: "04",
        title: "Transport sur mesure",
        description: "Voitures jusqu’à 7 passagers, véhicules VIP jusqu’à 10, vans jusqu’à 14 et bus jusqu’à 44 passagers.",
        icon: CarFront,
        theme: "gold" as CardTheme,
        tiltClass: "md:-rotate-[1.5deg] md:translate-y-8",
      },
    ],
    cta: "Parler à l’équipe MADA",
  },
} satisfies Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    items: {
      number: string;
      title: string;
      description: string;
      icon: typeof Route;
      theme: CardTheme;
      tiltClass: string;
    }[];
    cta: string;
  }
>;

export default function WhyChooseMada({ lang }: WhyChooseMadaProps) {
  const rootRef = useRef<HTMLElement>(null);
  const t = copy[lang];
  const isArabic = lang === "ar";

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const header = root.querySelector<HTMLElement>("[data-why-header]");
      const cards = root.querySelectorAll<HTMLElement>("[data-why-card]");
      const routePath = root.querySelector<SVGPathElement>("[data-flight-route]");
      const footer = root.querySelector<HTMLElement>("[data-why-footer]");

      if (header) {
        gsap.fromTo(header, { autoAlpha: 0, y: 24 }, {
          autoAlpha: 1, y: 0, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 80%", once: true }
        });
      }

      if (routePath) {
        const length = routePath.getTotalLength();
        gsap.set(routePath, { strokeDasharray: `${length}`, strokeDashoffset: length });
        gsap.to(routePath, {
          strokeDashoffset: 0, duration: 1.6, ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 72%", once: true }
        });
      }

      if (cards) {
        gsap.fromTo(cards, { autoAlpha: 0, y: 36, scale: 0.96 }, {
          autoAlpha: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.14, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: root, start: "top 72%", once: true }
        });
      }

      if (footer) {
        gsap.fromTo(footer, { autoAlpha: 0, y: 20 }, {
          autoAlpha: 1, y: 0, duration: 0.75, ease: "power3.out",
          scrollTrigger: { trigger: footer, start: "top 90%", once: true }
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="why-mada"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate overflow-hidden bg-mist py-[clamp(5.5rem,9vw,9rem)] text-mada-navy"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_95%,var(--color-line)_100%)] bg-[size:100%_72px] opacity-45"
      />

      <div className="shell relative">
        {/* هيدر متناسق تماماً مع السكشن العلوي (مُحاذى لليمين في العربية واليسار في الإنجليزية) */}
        <header data-why-header className="flex flex-col items-start text-start max-w-3xl">
          <span className="meta inline-flex items-center gap-2.5 text-gold-deep">
            <span className="h-px w-6 bg-mada-gold" aria-hidden="true" />
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-[clamp(2.25rem,4.5vw,4rem)] font-semibold tracking-tight text-mada-navy leading-[1.12]">
            {t.title}{" "}
            <span className="text-cyan-ribbon">{t.accent}</span>
          </h2>

          <p className="mt-4 max-w-[54ch] text-sm md:text-base leading-relaxed text-slate">
            {t.lead}
          </p>
        </header>

        {/* الكروت الفخمة والمائلة */}
        <div className="relative mx-auto mt-14 max-w-5xl md:mt-20">
          <svg aria-hidden="true" viewBox="0 0 900 620" fill="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block rtl:-scale-x-100">
            <path
              data-flight-route
              d="M 230 140 C 440 120, 520 190, 670 210 C 560 330, 340 330, 230 430 C 420 460, 540 500, 680 490"
              stroke="var(--color-mada-gold)"
              strokeWidth="2"
              strokeDasharray="8 8"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>

          <div className="relative z-10 grid gap-7 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
            {t.items.map((item) => {
              const Icon = item.icon;
              const isGold = item.theme === "gold";

              return (
                <article
                  key={item.number}
                  data-why-card
                  className={`group relative rounded-[28px] border border-line/90 bg-white p-3.5 shadow-[0_22px_50px_-18px_rgba(3,25,52,0.09)] transition-all duration-500 ease-[var(--ease-out-expo)] hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:border-mada-cyan/50 hover:shadow-[0_30px_65px_-16px_rgba(3,25,52,0.16)] sm:p-4 ${item.tiltClass}`}
                >
                  <div className="flex items-center justify-between px-3 pb-3 pt-1">
                    <span className="num inline-flex items-center gap-2 text-xs font-bold tracking-wider text-mada-navy/75">
                      <span className={`h-2 w-2 rounded-full ${isGold ? "bg-mada-gold" : "bg-mada-cyan"}`} />
                      {item.number}
                    </span>

                    <div className="relative flex items-center" aria-hidden="true">
                      <span className={`h-5 w-5 rounded-full opacity-35 transition-transform duration-500 group-hover:-translate-x-1.5 rtl:group-hover:translate-x-1.5 ${isGold ? "bg-mada-gold" : "bg-mada-cyan"}`} />
                      <span className={`-ms-3 h-5 w-5 rounded-full opacity-65 transition-transform duration-500 group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5 ${isGold ? "bg-gold-ribbon" : "bg-cyan-ribbon"}`} />
                      <span className={`-ms-3 h-5 w-5 rounded-full shadow-sm ${isGold ? "bg-mada-gold" : "bg-mada-cyan"}`} />
                    </div>
                  </div>

                  <div className={`relative overflow-hidden rounded-[20px] px-6 pb-8 pt-7 transition-colors duration-500 sm:px-8 sm:pb-9 sm:pt-8 ${isGold ? "bg-gradient-to-br from-gold-light/30 via-gold-light/15 to-mist" : "bg-gradient-to-br from-mada-cyan/[0.09] via-mada-cyan/[0.04] to-mist"}`}>
                    <div className="relative mb-6 inline-flex items-center justify-center">
                      <svg aria-hidden="true" viewBox="0 0 100 100" className={`h-20 w-20 transition-transform duration-700 ease-out group-hover:rotate-45 group-hover:scale-105 ${isGold ? "text-mada-gold/25" : "text-mada-cyan/20"}`}>
                        <circle cx="50" cy="22" r="14" fill="currentColor" />
                        <circle cx="50" cy="78" r="14" fill="currentColor" />
                        <circle cx="22" cy="50" r="14" fill="currentColor" />
                        <circle cx="78" cy="50" r="14" fill="currentColor" />
                        <circle cx="30" cy="30" r="12" fill="currentColor" />
                        <circle cx="70" cy="70" r="12" fill="currentColor" />
                        <circle cx="70" cy="30" r="12" fill="currentColor" />
                        <circle cx="30" cy="70" r="12" fill="currentColor" />
                      </svg>
                      <span className="absolute grid h-12 w-12 place-items-center rounded-full bg-steel text-white shadow-[0_10px_22px_-6px_rgba(3,25,52,0.45)] transition-transform duration-300 group-hover:scale-110">
                        <Icon size={21} strokeWidth={1.7} className={isGold ? "text-mada-gold" : "text-cyan-bright"} />
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold leading-snug text-mada-navy md:text-[1.35rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate md:text-[0.95rem]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div data-why-footer className="mt-16 flex justify-center md:mt-24">
          <Link
            href={localeHref(lang, "/contact")}
            className="group inline-flex min-h-13 items-center gap-3.5 rounded-full bg-steel px-8 text-sm font-semibold text-white shadow-[0_16px_35px_-12px_rgba(3,25,52,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-steel-hover"
          >
            <span>{t.cta}</span>
            <span
              className="
                ms-1 grid size-8 shrink-0 place-items-center
                rounded-full border border-mada-gold/30
                text-mada-gold
                transition-all duration-300
                group-hover:border-mada-gold
                group-hover:bg-mada-gold group-hover:text-mada-navy
              "
            >
<ArrowUpRight size={16} />            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}