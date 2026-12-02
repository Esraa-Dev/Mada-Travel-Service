"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  ArrowRight,
  BusFront,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Van,
} from "lucide-react";

import type { Locale } from "@/lib/i18n";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/motion";
import { WaButton } from "@/components/ui/WaButton";

type Localized = {
  ar: string;
  en: string;
  fr: string;
};

type Vehicle = {
  id: string;
  name: Localized;
  description: Localized;
  suitable: Localized;
  icon: typeof CarFront;
  photos: string[];
  capacity: number;
};

const FIVE_MINUTES_MS = 5 * 60 * 1000;

const vehicles: Vehicle[] = [
  {
    id: "regular",
    capacity: 7,
    name: { ar: "سيارات عادية", en: "Regular cars", fr: "Voitures standard" },
    description: {
      ar: "سيارات مريحة للتنقل اليومي والجولات والاستقبال من المطار.",
      en: "Comfortable cars for airport transfers, day tours and getting around.",
      fr: "Des voitures confortables pour les transferts, les excursions et les trajets du quotidien.",
    },
    suitable: {
      ar: "الأزواج والعائلات الصغيرة",
      en: "Couples and small families",
      fr: "Les couples et les petites familles",
    },
    icon: CarFront,
    photos: [
      "/fleets/family-car-7-1.webp",
      "/fleets/family-car-7-2.webp",
      "/fleets/family-car-7-3.webp",
    ],
  },
  {
    id: "vip",
    capacity: 10,
    name: { ar: "سيارات VIP", en: "VIP vehicles", fr: "Véhicules VIP" },
    description: {
      ar: "سيارات فاخرة لمن يريد راحة وخصوصية أكبر في رحلته.",
      en: "Premium vehicles for travellers who want extra comfort and privacy.",
      fr: "Des véhicules haut de gamme pour plus de confort et d’intimité.",
    },
    suitable: {
      ar: "الرحلات الخاصة والمناسبات ورجال الأعمال",
      en: "Private trips, special occasions and business travel",
      fr: "Voyages privés, occasions spéciales et déplacements d’affaires",
    },
    icon: CarFront,
    photos: [
      "/fleets/vip-car-1.webp",
      "/fleets/vip-car-2.webp",
      "/fleets/vip-car-3.webp",
      "/fleets/vip-car-4.webp",
    ],
  },
  {
    id: "vans",
    capacity: 14,
    name: { ar: "فانات", en: "Vans", fr: "Vans" },
    description: {
      ar: "فانات واسعة فيها مكان مريح للعائلة والحقائب.",
      en: "Spacious vans with room for the whole family and the luggage.",
      fr: "Des vans spacieux, avec de la place pour toute la famille et les bagages.",
    },
    suitable: {
      ar: "العائلات الكبيرة والمجموعات الصغيرة",
      en: "Large families and small groups",
      fr: "Les grandes familles et les petits groupes",
    },
    icon: Van,
    photos: [
      "/fleets/family-van-14.webp",
      "/fleets/family-van-1.webp",
      "/fleets/family-van-2.webp",
    ],
  },
  {
    id: "buses",
    capacity: 44,
    name: { ar: "حافلات المجموعات", en: "Group buses", fr: "Bus pour groupes" },
    description: {
      ar: "حافلات مريحة لنقل المجموعات في الجولات والتنقل بين المدن.",
      en: "Comfortable buses for group tours and travel between cities.",
      fr: "Des bus confortables pour les excursions de groupe et les trajets entre villes.",
    },
    suitable: {
      ar: "المجموعات والوكالات والرحلات الجماعية",
      en: "Groups, agencies and group trips",
      fr: "Les groupes, les agences et les voyages organisés",
    },
    icon: BusFront,
    photos: ["/fleets/group-bus.webp"],
  },
];

const content = {
  ar: {
    eyebrow: "السيارات والحافلات",
    title: "سيارة تناسب عددكم.",
    subtitle:
      "سواء كنتم شخصين أو عائلة أو مجموعة كبيرة، نختار لكم السيارة المناسبة مع سائق.",
    suitableLabel: "مناسبة لـ",
    upTo: "حتى",
    passengers: "راكباً",
    capacityLabel: "السعة",
    enquire: "استفسر عن هذه الفئة",
    previous: "السابق",
    next: "التالي",
    prevPhoto: "الصورة السابقة",
    nextPhoto: "الصورة التالية",
    greeting: "مرحبًا",
    cyclePhoto: "تغيير الصورة",
  },
  en: {
    eyebrow: "CARS & BUSES",
    title: "The right vehicle for your group.",
    subtitle:
      "Whether you are two, a family or a large group, we match you with the right vehicle and driver.",
    suitableLabel: "Suitable for",
    upTo: "Up to",
    passengers: "passengers",
    capacityLabel: "Capacity",
    enquire: "Ask about this option",
    previous: "Previous",
    next: "Next",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
    greeting: "Hello",
    cyclePhoto: "Next photo",
  },
  fr: {
    eyebrow: "VOITURES ET BUS",
    title: "Le bon véhicule pour votre groupe.",
    subtitle:
      "Que vous soyez deux, en famille ou en grand groupe, nous vous proposons le véhicule adapté, avec chauffeur.",
    suitableLabel: "Idéal pour",
    upTo: "Jusqu’à",
    passengers: "passagers",
    capacityLabel: "Capacité",
    enquire: "Demander des informations",
    previous: "Précédent",
    next: "Suivant",
    prevPhoto: "Photo précédente",
    nextPhoto: "Photo suivante",
    greeting: "Bonjour",
    cyclePhoto: "Photo suivante",
  },
};

export function FleetSection({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const isArabic = locale === "ar";
  const t = content[locale];

  const vehicle = vehicles[activeIndex];
  const Icon = vehicle.icon;
  const currentPhoto = vehicle.photos[photoIndex] ?? vehicle.photos[0];
  const hasMultiplePhotos = vehicle.photos.length > 1;

  const PrevIcon = isArabic ? ChevronRight : ChevronLeft;
  const NextIcon = isArabic ? ChevronLeft : ChevronRight;
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  const selectVehicle = (index: number) => {
    const normalized = (index + vehicles.length) % vehicles.length;
    setActiveIndex(normalized);
    setPhotoIndex(0);
  };

  const selectPhoto = (index: number) => {
    const total = vehicle.photos.length;
    setPhotoIndex((index + total) % total);
  };

  const handlePhotoClick = () => {
    if (!hasMultiplePhotos) return;
    if (photoIndex + 1 < vehicle.photos.length) {
      setPhotoIndex(photoIndex + 1);
      return;
    }
    selectVehicle(activeIndex + 1);
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      setPhotoIndex((prevPhoto) => {
        const currentVehicle = vehicles[activeIndex];

        if (prevPhoto + 1 < currentVehicle.photos.length) {
          return prevPhoto + 1;
        }

        setActiveIndex((prevVehicle) => (prevVehicle + 1) % vehicles.length);
        return 0;
      });
    }, FIVE_MINUTES_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGsap();

      const section = sectionRef.current;
      if (!section) return;

      gsap.fromTo(
        section.querySelectorAll("[data-fleet-intro]"),
        { y: 18, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.08,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        }
      );
    },
    { scope: sectionRef, dependencies: [locale] }
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGsap();

      const card = cardRef.current;
      if (!card) return;

      gsap.fromTo(
        card.querySelectorAll("[data-fleet-animate]"),
        { y: 10, autoAlpha: 0.45 },
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.04,
          duration: 0.35,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        }
      );
    },
    { scope: cardRef, dependencies: [activeIndex, photoIndex] }
  );

  return (
    <section
      ref={sectionRef}
      id="fleet"
      dir={isArabic ? "rtl" : "ltr"}
      className="border-t border-line bg-mist py-20 text-mada-navy sm:py-28"
    >
      <div className="shell">
        <div
          data-fleet-intro
          className="flex flex-col justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-mada-gold transition-all duration-300" />
              <p className="meta text-cyan-deep">{t.eyebrow}</p>
            </div>

            <h2 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-mada-navy">
              {t.title}
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectVehicle(activeIndex - 1)}
              aria-label={t.previous}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-mada-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-mada-cyan hover:text-cyan-deep"
            >
              <PrevIcon size={18} />
            </button>

            <button
              type="button"
              onClick={() => selectVehicle(activeIndex + 1)}
              aria-label={t.next}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-mada-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-mada-cyan hover:text-cyan-deep"
            >
              <NextIcon size={18} />
            </button>
          </div>
        </div>

        <div data-fleet-intro className="mt-8 flex flex-wrap gap-2.5">
          {vehicles.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const ItemIcon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectVehicle(idx)}
                aria-pressed={isSelected}
                className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? "bg-steel font-semibold text-white"
                    : "border border-line bg-white text-mada-navy hover:-translate-y-0.5 hover:border-mada-cyan"
                }`}
              >
                <ItemIcon
                  size={16}
                  className={isSelected ? "text-mada-cyan" : "text-cyan-deep"}
                />
                <span>{item.name[locale]}</span>
                <span
                  className={`num rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isSelected
                      ? "bg-white/15 text-white"
                      : "bg-mist text-cyan-deep"
                  }`}
                >
                  {item.capacity}
                </span>
              </button>
            );
          })}
        </div>

        <div
          ref={cardRef}
          className="mt-8 grid items-center gap-8 rounded-2xl border border-line bg-white p-5 sm:p-4 lg:grid-cols-12 lg:gap-12"
        >
          <div data-fleet-animate className="lg:col-span-7">
            <div
              role="button"
              tabIndex={0}
              onClick={handlePhotoClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handlePhotoClick();
                }
              }}
              aria-label={t.cyclePhoto}
              className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl bg-mist"
            >
              <Image
                src={currentPhoto}
                alt={`${vehicle.name[locale]} — ${t.upTo} ${vehicle.capacity} ${t.passengers}`}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
                <span className="grid size-9 place-items-center rounded-full bg-white/90 text-mada-navy backdrop-blur-sm">
                  <Icon size={17} />
                </span>

                {hasMultiplePhotos && (
                  <span className="num rounded-full bg-mada-navy/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {photoIndex + 1} / {vehicle.photos.length}
                  </span>
                )}
              </div>

              {hasMultiplePhotos && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between"
                >
                  <button
                    type="button"
                    onClick={() => selectPhoto(photoIndex - 1)}
                    aria-label={t.prevPhoto}
                    className="pointer-events-auto grid size-10 cursor-pointer place-items-center rounded-full bg-white/90 text-mada-navy shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-cyan-deep"
                  >
                    <PrevIcon size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => selectPhoto(photoIndex + 1)}
                    aria-label={t.nextPhoto}
                    className="pointer-events-auto grid size-10 cursor-pointer place-items-center rounded-full bg-white/90 text-mada-navy shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-cyan-deep"
                  >
                    <NextIcon size={18} />
                  </button>
                </div>
              )}

              {hasMultiplePhotos && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute inset-x-4 bottom-4 flex items-center justify-center gap-2"
                >
                  {vehicle.photos.map((photo, idx) => (
                    <button
                      key={photo}
                      type="button"
                      onClick={() => setPhotoIndex(idx)}
                      aria-label={`${vehicle.name[locale]} ${idx + 1}`}
                      aria-current={idx === photoIndex ? "true" : undefined}
                      className="group/dot grid h-6 min-w-6 cursor-pointer place-items-center"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          idx === photoIndex
                            ? "w-7 bg-mada-cyan"
                            : "w-2 bg-white/70 group-hover/dot:bg-white"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <span
              data-fleet-animate
              className="num text-xs font-semibold text-gold-deep"
            >
              0{activeIndex + 1}
            </span>

            <h3
              data-fleet-animate
              className="mt-2 text-2xl font-bold text-mada-navy sm:text-4xl"
            >
              {vehicle.name[locale]}
            </h3>

            <p
              data-fleet-animate
              className="mt-4 text-sm leading-7 text-slate sm:text-base"
            >
              {vehicle.description[locale]}
            </p>

            <div
              data-fleet-animate
              className="mt-6 flex items-center gap-4 rounded-2xl bg-mist p-4"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-steel text-white">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium text-slate">
                  {t.capacityLabel}
                </p>
                <p className="text-lg font-bold text-mada-navy">
                  {t.upTo} <span className="num">{vehicle.capacity}</span>{" "}
                  {t.passengers}
                </p>
              </div>
            </div>

            <div
              data-fleet-animate
              className="mt-5 border-t border-line pt-5 text-sm"
            >
              <span className="text-slate">{t.suitableLabel}: </span>
              <span className="font-semibold text-cyan-deep">
                {vehicle.suitable[locale]}
              </span>
            </div>

            <div data-fleet-animate className="mt-7">
              <WaButton
                locale={locale}
                heading={`${t.greeting}: ${vehicle.name[locale]}`}
                className="w-full justify-center rounded-full text-sm sm:w-fit"
              >
                <span>{t.enquire}</span>
                <ArrowIcon size={16} />
              </WaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}