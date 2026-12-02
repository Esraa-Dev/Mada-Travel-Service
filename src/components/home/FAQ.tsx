"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { useGSAP } from "@gsap/react";
import type { Locale } from "@/lib/i18n";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/motion";

type Lang = Locale;

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

type FaqHeading = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
};

type TravelFaqProps = {
  lang: Lang;
  items?: FaqItem[];
  /** Overrides the section heading, so each page can ask its own questions. */
  heading?: Partial<FaqHeading>;
  backgroundImage?: string;
};

const copy: Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
    section: string;
    items: FaqItem[];
  }
> = {
  ar: {
    eyebrow: "الأسئلة الشائعة",
    title: "إجابات واضحة",
    accent: "قبل الرحلة.",
    description:
      "أكثر ما يسألنا عنه المسافرون: السائقون، والأكل الحلال، وتذاكر الأماكن السياحية، ومستوى الفنادق.",
    section: "الأسئلة الشائعة",
    items: [
      {
        id: "arabic-driver",
        question: "هل يتوفر سائق عربي وهل يوجد دعم مستمر أثناء الرحلة؟",
        answer:
          "نعم، نوفر سائقين يتحدثون العربية في وجهات مختارة، هي ماليزيا وبالي. ودعمنا بالعربية متاح لك على مدار 24 ساعة طوال رحلتك.",
      },
      {
        id: "halal-food",
        question: "كيف تساعدوننا في معرفة المطاعم الحلال والخدمات القريبة؟",
        answer:
          "نوجه المسافرين باستمرار إلى المطاعم الموثوقة التي تقدم أكلًا حلالًا، ونوضح لهم أقرب المطاعم والخدمات اليومية المحيطة بمكان إقامتهم وبرنامجهم.",
      },
      {
        id: "attraction-discounts",
        question: "هل تتوفر تخفيضات على تذاكر دخول الأماكن السياحية؟",
        answer:
          "نعم، نوفر تخفيضات على تذاكر بعض الأماكن السياحية والأنشطة المختارة. اسألنا عبر واتساب عن الأماكن التي تهمك.",
      },
      {
        id: "hotel-cleanliness",
        question: "كيف تضمنون مستوى النظافة وجودة الفنادق المختارة؟",
        answer:
          "نتابع آراء وتقييمات عملائنا بعد كل إقامة، ونراجع مستوى النظافة والخدمة باستمرار عند اختيار الفنادق التي نرشحها لك.",
      },
    ],
  },
  en: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    title: "Clear answers",
    accent: "before you go.",
    description:
      "Common questions about Arabic-speaking drivers, halal dining, attraction ticket discounts, and hotel cleanliness.",
    section: "Frequently asked questions",
    items: [
      {
        id: "arabic-driver",
        question: "Are Arabic-speaking drivers available, and is support offered 24/7?",
        answer:
          "Yes, Arabic-speaking drivers are available in selected destinations: Malaysia and Bali. Our Arabic-speaking support is available 24/7 throughout your trip.",
      },
      {
        id: "halal-food",
        question: "How do you help with halal dining and nearby services?",
        answer:
          "We guide travelers to halal food options and share clear information on nearby restaurants and essential services around their stay and daily route.",
      },
      {
        id: "attraction-discounts",
        question: "Can you arrange discounts on tourist attraction tickets?",
        answer:
          "Yes, we can offer discounts on selected attractions and activities. Ask us on WhatsApp about the places you have in mind.",
      },
      {
        id: "hotel-cleanliness",
        question: "How do you monitor hotel cleanliness and standards?",
        answer:
          "We follow up on our guests’ feedback after every stay and keep checking cleanliness and service when choosing the hotels we recommend.",
      },
    ],
  },
  fr: {
    eyebrow: "FOIRE AUX QUESTIONS",
    title: "Des réponses claires",
    accent: "avant le départ.",
    description:
      "Les questions fréquentes sur les chauffeurs arabophones, la restauration halal, les réductions sur les sites et la propreté des hôtels.",
    section: "Foire aux questions",
    items: [
      {
        id: "arabic-driver",
        question: "Proposez-vous un chauffeur arabophone et une assistance continue ?",
        answer:
          "Oui, des chauffeurs arabophones sont disponibles dans certaines destinations : la Malaisie et Bali. Notre assistance en arabe est joignable 24h/24 pendant tout le voyage.",
      },
      {
        id: "halal-food",
        question: "Comment nous guidez-vous pour les restaurants halal et les services proches ?",
        answer:
          "Nous orientons nos voyageurs vers des adresses proposant une cuisine halal et les informons des restaurants et services à proximité de leur hébergement.",
      },
      {
        id: "attraction-discounts",
        question: "Offrez-vous des réductions sur l’entrée des lieux touristiques ?",
        answer:
          "Oui, nous proposons des réductions sur une sélection de sites et d’activités. Demandez-nous sur WhatsApp pour les lieux qui vous intéressent.",
      },
      {
        id: "hotel-cleanliness",
        question: "Comment suivez-vous la propreté et la qualité des hôtels ?",
        answer:
          "Nous suivons les avis de nos voyageurs après chaque séjour et vérifions régulièrement la propreté et le service des hôtels que nous recommandons.",
      },
    ],
  },
};

export default function TravelFaq({
  lang,
  items,
  heading,
  backgroundImage = "/photos/travel.webp",
}: TravelFaqProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const t = { ...copy[lang], ...heading };
  const faqItems = items && items.length > 0 ? items : t.items;
  const isArabic = lang === "ar";

  useGSAP(
    () => {
      registerGsap();
      if (prefersReducedMotion()) return;

      const root = rootRef.current;
      if (!root) return;

      gsap.fromTo(
        "[data-faq-header]",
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

      gsap.fromTo(
        "[data-faq-item]",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 76%",
            once: true,
          },
        },
      );
    },
    { scope: rootRef, dependencies: [lang] },
  );

  if (!faqItems.length) return null;

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      ref={rootRef}
      id="faq"
      dir={isArabic ? "rtl" : "ltr"}
      lang={lang}
      className="relative overflow-hidden bg-mist py-[clamp(5.5rem,9vw,8.75rem)] font-sans text-mada-navy"
      aria-label={t.section}
    >
      {backgroundImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-no-repeat opacity-15"
          style={{
            backgroundImage: `url("${backgroundImage}")`,
            backgroundPosition: isArabic ? "right center" : "right center",
            transform: isArabic ? "scaleX(-1)" : "none",
          }}
        />
      )}

      <div className="shell relative z-10">
        <header
          data-faq-header
          className="flex max-w-3xl flex-col items-start text-start"
        >
          <span className="meta inline-flex items-center gap-2.5 text-gold-deep">
            <span className="h-px w-6 bg-mada-gold" aria-hidden="true" />
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.12] tracking-tight text-mada-navy">
            {t.title}{" "}
            <span className="text-cyan-ribbon">{t.accent}</span>
          </h2>

          <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-slate md:text-base">
            {t.description}
          </p>
        </header>

        <div className="mt-12 m-auto max-w-4xl space-y-3.5 md:mt-14">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                data-faq-item
                className="overflow-hidden rounded-2xl bg-white shadow-[0_14px_35px_-22px_rgba(3,25,52,0.22)] transition-shadow duration-300 hover:shadow-[0_18px_42px_-20px_rgba(3,25,52,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start transition-colors duration-200 sm:px-7 sm:py-6"
                >
                  <span className="text-base font-semibold leading-snug text-mada-navy sm:text-lg">
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-xl transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 bg-mada-gold text-mada-navy/80"
                        : "bg-mist text-mada-navy"
                    }`}
                  >
                    <Plus size={18} strokeWidth={2.2} />
                  </span>
                </button>

                <div
                  id={panelId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 pt-1 text-sm leading-[1.85] text-slate sm:px-7 sm:pb-7 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }),
        }}
      />
    </section>
  );
}