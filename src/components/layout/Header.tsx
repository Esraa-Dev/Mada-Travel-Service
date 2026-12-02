"use client";

import Link from "next/link";
import { BuildTripLink } from "@/components/ui/BuildTripLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Globe,
  Menu,
  X,
} from "lucide-react";
import { useGSAP } from "@gsap/react";

import { Logo } from "@/components/ui/Logo";
import { WaIcon } from "@/components/layout/WhatsAppDock";
import { destinations } from "@/lib/content/destinations";
import { siteConfig } from "@/lib/content/site";
import {
  localeHref,
  switchLocalePath,
  tr,
  LOCALES,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/motion";

const navCopy = {
  home: { ar: "الرئيسية", en: "Home", fr: "Accueil" },
  destinations: { ar: "الوجهات", en: "Destinations", fr: "Destinations" },
  packages: { ar: "الباقات", en: "Packages", fr: "Circuits" },
  services: { ar: "الخدمات", en: "Services", fr: "Services" },
  about: { ar: "من نحن", en: "About Us", fr: "À propos" },
  contact: { ar: "تواصل معنا", en: "Contact", fr: "Contact" },
  menu: { ar: "القائمة", en: "Menu", fr: "Menu" },
  close: { ar: "إغلاق القائمة", en: "Close menu", fr: "Fermer le menu" },
  language: {
    ar: "تغيير اللغة",
    en: "Change language",
    fr: "Changer de langue",
  },
  whatsapp: {
    ar: "تواصل عبر واتساب",
    en: "Contact on WhatsApp",
    fr: "Nous écrire sur WhatsApp",
  },
  viewAll: {
    ar: "عرض كل الوجهات",
    en: "View all destinations",
    fr: "Voir toutes les destinations",
  },
  direct: {
    ar: "وجهتنا الرئيسية",
    en: "Our signature destination",
    fr: "Notre destination phare",
  },
  mainNav: {
    ar: "التنقل الرئيسي",
    en: "Main navigation",
    fr: "Navigation principale",
  },
  homeLink: {
    ar: "مدى — الصفحة الرئيسية",
    en: "MADA Travel — home",
    fr: "MADA Travel — accueil",
  },
  plan: { ar: "صمّم رحلتك", en: "Build your trip", fr: "Créer mon voyage" },
} satisfies Record<string, Record<Locale, string>>;

const LANGUAGE_NAMES: Record<Locale, { short: string; native: string }> = {
  ar: { short: "AR", native: "العربية" },
  en: { short: "EN", native: "English" },
  fr: { short: "FR", native: "Français" },
};

const navItems = [
  { href: "/packages", key: "packages" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;

  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const sheetRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const destRef = useRef<HTMLDivElement>(null);

  const isArabic = locale === "ar";

  const label = (key: keyof typeof navCopy) => navCopy[key][locale];

  const active = (path: string) => {
    const base = `/${locale}${path}`;
    return path === ""
      ? pathname === base || pathname === `${base}/`
      : pathname === base || pathname.startsWith(`${base}/`);
  };

  const whatsappHref = `https://wa.me/${siteConfig.whatsapp[0].number}`;

  // Handles header scroll behavior:
  // detects scrolling, hides the header when scrolling down,
  // shows it when scrolling up, and updates the reading progress bar.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 18);
      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        setTucked(delta > 0 && y > 480);
        lastY = y;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Closes all navigation menus whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
    setDestOpen(false);
    setLangOpen(false);
  }, [pathname]);

  // Handles dropdown interactions:
  // closes menus on Escape or outside clicks,
  // and restores keyboard focus for accessibility.
  useEffect(() => {
    if (!langOpen && !destOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (langOpen)
        langRef.current?.querySelector<HTMLElement>("button")?.focus();
      if (destOpen)
        destRef.current?.querySelector<HTMLElement>("button")?.focus();
      setLangOpen(false);
      setDestOpen(false);
    };

    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!langRef.current?.contains(target)) setLangOpen(false);
      if (!destRef.current?.contains(target)) setDestOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [langOpen, destOpen]);

  // Locks background scrolling when the mobile menu is open
  // and allows closing it with the Escape key.

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Animates the mobile menu and its items when opened.
  useGSAP(
    () => {
      if (!mobileOpen || prefersReducedMotion()) return;
      registerGsap();

      const sheet = sheetRef.current;
      if (!sheet) return;

      const fromX = isArabic ? 36 : -36;

      gsap.fromTo(
        sheet,
        { x: fromX, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.42,
          ease: "power3.out",
          clearProps: "transform",
        },
      );

      gsap.fromTo(
        sheet.querySelectorAll("[data-sheet-item]"),
        { y: 12, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.035,
          delay: 0.08,
          duration: 0.38,
          ease: "power3.out",
        },
      );
    },
    { scope: sheetRef, dependencies: [mobileOpen, isArabic] },
  );

  const localeName = LANGUAGE_NAMES[locale].short;

  return (
    <>
      <header
        dir={isArabic ? "rtl" : "ltr"}
        className={cn(
          "fixed inset-x-0 top-0 z-50 px-3 pt-2.5 transition-[padding,transform] duration-500 ease-out-expo sm:px-6 sm:pt-5",
          scrolled && "pt-2 sm:pt-3",
          tucked &&
            !mobileOpen &&
            !destOpen &&
            !langOpen &&
            "translate-y-[-120%] motion-reduce:translate-y-0",
        )}
        onFocusCapture={() => setTucked(false)}
      >
        <div
          className={cn(
            "relative mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-2 rounded-[20px] border px-3.5 shadow-[0_12px_45px_rgba(2,13,28,0.18)] backdrop-blur-xl transition-all duration-500 sm:h-17.5 sm:rounded-[22px] sm:px-6",
            scrolled || mobileOpen
              ? "border-white/15 bg-ink-900/95"
              : "border-white/15 bg-ink-900/80",
          )}
        >
          <span
            ref={progressRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-linear-to-r from-gold-700 via-gold-500 to-gold-300 rtl:origin-right"
          />
          {/* Logo */}
          <Link
            href={localeHref(locale, "")}
            aria-label={label("homeLink")}
            className="flex min-w-0 shrink items-center"
          >
            <Logo locale={locale} tone="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={label("mainNav")}
            className="hidden min-w-0 flex-1 items-center justify-center gap-6 xl:flex 2xl:gap-8"
          >
            <Link
              href={localeHref(locale, "")}
              className={cn(
                "whitespace-nowrap py-5 text-[15px] font-medium transition-colors",
                active("")
                  ? "text-lagoon-400"
                  : "text-white/90 hover:text-lagoon-400",
              )}
            >
              {label("home")}
            </Link>

            {/* Destinations Dropdown */}
            <div
              ref={destRef}
              className="relative"
              onMouseEnter={() => setDestOpen(true)}
              onMouseLeave={() => setDestOpen(false)}
            >
              <button
                type="button"
                aria-expanded={destOpen}
                aria-controls="mada-dest-menu"
                onClick={() => setDestOpen((v) => !v)}
                className={cn(
                  "flex items-center gap-2 whitespace-nowrap py-5 text-[15px] font-medium transition-colors hover:text-lagoon-400",
                  active("/destinations") ? "text-lagoon-400" : "text-white/90",
                )}
              >
                {label("destinations")}
                <ChevronDown
                  size={14}
                  className={cn(
                    "transition-transform duration-200",
                    destOpen && "rotate-180",
                  )}
                />
              </button>

              <div
                id="mada-dest-menu"
                hidden={!destOpen}
                className="absolute inset-s-1/2 top-full w-130 -translate-x-1/2 pt-3 rtl:translate-x-1/2"
              >
                <div className="grid grid-cols-[1.1fr_1fr] overflow-hidden rounded-2xl border border-white/10 bg-ink-900 text-white shadow-2xl shadow-ink-950/40">
                  <Link
                    href={localeHref(locale, "/destinations/malaysia")}
                    className="flex min-h-48 flex-col justify-between border-e border-white/10 p-6 transition-colors hover:bg-white/5"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-gold-500">
                      {label("direct")}
                    </span>

                    <span>
                      <strong className="block text-3xl">
                        {tr(destinations[0].name, locale)}
                      </strong>

                      <span className="mt-2 block text-sm text-white/65">
                        {tr(destinations[0].tagline, locale)}
                      </span>
                    </span>
                  </Link>

                  <div className="py-3">
                    {destinations.slice(1).map((destination) => (
                      <Link
                        key={destination.slug}
                        href={localeHref(
                          locale,
                          `/destinations/${destination.slug}`,
                        )}
                        className="flex items-center justify-between px-5 py-2.5 text-sm text-white/85 transition-colors hover:bg-white/5 hover:text-lagoon-400"
                      >
                        {tr(destination.name, locale)}

                        {isArabic ? (
                          <ArrowLeft size={15} />
                        ) : (
                          <ArrowRight size={15} />
                        )}
                      </Link>
                    ))}

                    <Link
                      href={localeHref(locale, "/destinations")}
                      className="mt-2 block border-t border-white/10 px-5 pt-3 text-xs font-semibold text-lagoon-400"
                    >
                      {label("viewAll")}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Navigation Links */}
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={localeHref(locale, item.href)}
                className={cn(
                  "whitespace-nowrap py-5 text-[15px] font-medium transition-colors hover:text-lagoon-400",
                  active(item.href) ? "text-lagoon-400" : "text-white/90",
                )}
              >
                {label(item.key)}
              </Link>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <BuildTripLink
              href={localeHref(locale, "/plan")}
              size="sm"
              tone="dark"
              active={active("/plan")}
              rtl={isArabic}
              className="hidden lg:inline-flex"
            >
              {label("plan")}
            </BuildTripLink>

            {/* Language Switcher */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                className="flex h-9 items-center gap-1 rounded-full px-2 text-xs font-semibold text-white transition-colors hover:text-lagoon-400 sm:h-10 sm:gap-2 sm:px-2.5 sm:text-sm"
              >
                <Globe size={17} className="sm:size-4.75" aria-hidden="true" />

                <span className="sr-only">{label("language")}: </span>
                <span>{localeName}</span>

                <ChevronDown
                  size={13}
                  className={cn(
                    "transition-transform duration-200",
                    langOpen && "rotate-180",
                  )}
                />
              </button>

              {langOpen && (
                <div className="absolute inset-e-0 top-full mt-2 min-w-32 overflow-hidden rounded-xl border border-white/10 bg-ink-900 p-1 shadow-xl">
                  {LOCALES.map((code) => (
                    <Link
                      key={code}
                      href={switchLocalePath(pathname, code)}
                      hrefLang={code}
                      lang={code}
                      className={cn(
                        "block rounded-lg px-4 py-2 text-sm transition-colors hover:bg-white/10",
                        locale === code ? "text-lagoon-400" : "text-white",
                      )}
                    >
                      {LANGUAGE_NAMES[code].native}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* WhatsApp */}
            <Link
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label("whatsapp")}
              className="grid size-9 place-items-center rounded-full bg-lagoon-500 text-aqua-ink transition-all duration-300 hover:scale-105 hover:bg-lagoon-400 sm:size-11"
            >
              <WaIcon className="size-4.5 sm:size-5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="grid size-9 place-items-center rounded-xl text-white transition-colors hover:bg-white/10 sm:size-10 xl:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mada-classic-modern-menu"
              aria-label={mobileOpen ? label("close") : label("menu")}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <X size={22} strokeWidth={1.9} />
              ) : (
                <Menu size={22} strokeWidth={1.9} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Modern & Classic Side Menu for Mobile */}
      {mobileOpen && (
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className="fixed inset-0 z-50 xl:hidden"
        >
          <div
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-ink-950/60 backdrop-blur-xs"
          />
          <aside
            id="mada-classic-modern-menu"
            ref={sheetRef}
            aria-label={label("mainNav")}
            className={cn(
              "fixed inset-y-0 z-10 flex w-full max-w-sm flex-col justify-between overflow-y-auto overscroll-contain border-white/15 bg-linear-to-b from-ink-800/95 via-ink-800/95 to-ink-900/98 px-6 py-6 text-white shadow-[0_24px_60px_rgba(3,25,52,0.55)] backdrop-blur-2xl scrollbar-thin [scrollbar-color:rgba(0,220,249,0.45)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-lagoon-400/45 hover:[&::-webkit-scrollbar-thumb]:bg-lagoon-400/75",
              isArabic ? "inset-e-0 border-s" : "inset-s-0 border-e",
            )}
          >
            <div>
              <div
                data-sheet-item
                className="flex items-center justify-between border-b border-white/10 pb-5"
              >
                <Logo locale={locale} tone="dark" />

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={label("close")}
                  className="grid size-9 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-6 flex flex-col">
                <Link
                  data-sheet-item
                  href={localeHref(locale, "")}
                  className={cn(
                    "flex items-center justify-between border-b border-white/10 py-3.5 text-lg font-medium transition-colors",
                    active("")
                      ? "text-lagoon-400"
                      : "text-white/95 hover:text-lagoon-400",
                  )}
                >
                  <span>{label("home")}</span>
                </Link>

                <div data-sheet-item className="border-b border-white/10 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold-500">
                    {label("destinations")}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                    {destinations.map((destination) => {
                      const isDestActive = active(
                        `/destinations/${destination.slug}`,
                      );
                      return (
                        <Link
                          key={destination.slug}
                          href={localeHref(
                            locale,
                            `/destinations/${destination.slug}`,
                          )}
                          className={cn(
                            "py-1.5 text-sm transition-colors",
                            isDestActive
                              ? "font-semibold text-lagoon-400"
                              : "text-white/80 hover:text-lagoon-400",
                          )}
                        >
                          {tr(destination.name, locale)}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {navItems.map((item) => {
                  const isItemActive = active(item.href);
                  return (
                    <Link
                      data-sheet-item
                      key={item.href}
                      href={localeHref(locale, item.href)}
                      className={cn(
                        "flex items-center justify-between border-b border-white/10 py-3.5 text-lg font-medium transition-colors",
                        isItemActive
                          ? "text-lagoon-400"
                          : "text-white/95 hover:text-lagoon-400",
                      )}
                    >
                      <span>{label(item.key)}</span>

                      <span className="text-white/40">
                        {isArabic ? (
                          <ArrowLeft size={16} />
                        ) : (
                          <ArrowRight size={16} />
                        )}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Action Area */}
            <div data-sheet-item className="mt-8 pt-4">
              <div className="mb-4 flex items-center gap-2">
                {LOCALES.map((code) => (
                  <Link
                    key={code}
                    href={switchLocalePath(pathname, code)}
                    hrefLang={code}
                    lang={code}
                    className={cn(
                      "flex-1 rounded-xl border py-2 text-center text-xs font-semibold transition-colors",
                      locale === code
                        ? "border-lagoon-400 bg-lagoon-400 text-aqua-ink"
                        : "border-white/10 text-white/80 hover:bg-white/5",
                    )}
                  >
                    {LANGUAGE_NAMES[code].short}
                  </Link>
                ))}
              </div>

              <BuildTripLink
                href={localeHref(locale, "/plan")}
                size="lg"
                tone="dark"
                active={active("/plan")}
                rtl={isArabic}
                className="mb-3 w-full justify-between"
              >
                {label("plan")}
              </BuildTripLink>
              <Link
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-lagoon-500 px-5 py-3 text-sm font-semibold text-aqua-ink transition-colors hover:bg-lagoon-400"
              >
                <WaIcon className="size-5" />
                <span>{label("whatsapp")}</span>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
