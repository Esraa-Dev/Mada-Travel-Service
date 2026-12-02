"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { mountIntroTimeline } from "./intro-timeline";
import { cn } from "@/lib/cn";
import { loadIntroLogo } from "./intro-logo";

interface LoadingScreenProps {
  fullScreen?: boolean;
  label?: string;
  className?: string;
  onComplete?: () => void;
  onError?: () => void;
}

const LABELS: Record<string, string> = {
  ar: "جارٍ التحميل",
  en: "Loading",
  fr: "Chargement",
};

export function LoadingScreen({
  fullScreen = true,
  label,
  className,
  onComplete,
  onError,
}: LoadingScreenProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const completeRef = useRef(onComplete);
  const errorRef = useRef(onError);
  const pathname = usePathname();

  completeRef.current = onComplete;
  errorRef.current = onError;

  const announced =
    label ?? LABELS[pathname?.split("/")[1] ?? ""] ?? LABELS.en;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let disposed = false;
    let timeline: ReturnType<typeof mountIntroTimeline> = null;

    const fail = () => {
      if (disposed) return;

      stage.replaceChildren();
      (errorRef.current ?? completeRef.current)?.();
    };

    loadIntroLogo()
      .then((markup) => {
        if (disposed) return;

        if (!markup?.trim()) {
          fail();
          return;
        }

        stage.innerHTML = markup;

        timeline = mountIntroTimeline(stage);

        if (!timeline) {
          fail();
          return;
        }

        // Reduced motion: show the finished logo straight away instead of animating it.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          timeline.finalize();
          completeRef.current?.();
          return;
        }

        timeline.play(() => {
          if (!disposed) {
            completeRef.current?.();
          }
        });
      })
      .catch(fail);

    return () => {
      disposed = true;
      timeline?.dispose();
      stage.replaceChildren();
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "grid place-items-center bg-[#031934] bg-[radial-gradient(70%_55%_at_50%_46%,#0A2444_0%,#031934_72%)] px-[6vw]",
        fullScreen
          ? "fixed inset-0 z-[100]"
          : "min-h-[60svh] w-full rounded-3xl",
        className,
      )}
    >
      <span className="sr-only">{announced}</span>

      <div
        ref={stageRef}
        className="w-[min(82vw,860px)]"
      />
    </div>
  );
}
