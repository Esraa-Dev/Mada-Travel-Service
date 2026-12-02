"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { LoadingScreen } from "./LoadingScreen";
import { INTRO_LOGO_URL } from "./intro-logo";
import { INTRO_SEEN_KEY } from "./intro-config";
import { ScrollTrigger } from "@/lib/motion";
import { cn } from "@/lib/cn";

const FADE_MS = 550;
/** How long the finished logo stays on screen before fading out (the animation itself takes ~3 s). */
const HOLD_MS = 700;

type IntroPhase = "checking" | "show" | "leaving" | "gone";

export function IntroGate() {
  const [phase, setPhase] = useState<IntroPhase>("checking");
  const leaving = useRef(false);
  const timers = useRef<number[]>([]);
  const instanceId = useRef("");

  preload(INTRO_LOGO_URL, {
    as: "fetch",
    crossOrigin: "anonymous",
  });

  /**
   * Starts the fade-out after `delay` ms. A later call with delay 0 (skip) overrides a pending hold, so the
   * visitor is never stuck waiting. `remember` is false on failure so a broken intro is retried next visit
   * instead of being marked as seen.
   */
  const finish = useCallback((delay = 0, remember = true) => {
    if (leaving.current) return;

    if (remember) {
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // Storage may be unavailable.
      }
    }

    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    if (delay === 0) leaving.current = true;

    const leavingTimer = window.setTimeout(() => {
      leaving.current = true;
      setPhase("leaving");
    }, delay);

    const goneTimer = window.setTimeout(() => {
      document.documentElement.removeAttribute("data-intro");
      document.documentElement.style.overflow = "";

      setPhase("gone");
      ScrollTrigger.refresh();
    }, delay + FADE_MS);

    timers.current.push(leavingTimer, goneTimer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (!root.hasAttribute("data-intro")) {
      setPhase("gone");
      return;
    }

    // Only one IntroGate may run, even if it is mounted in both the layout and a page.
    const id = (instanceId.current ||= Math.random().toString(36).slice(2));
    const owner = root.getAttribute("data-intro-owner");
    if (owner && owner !== id) {
      setPhase("gone");
      return;
    }
    root.setAttribute("data-intro-owner", id);

    root.style.overflow = "hidden";
    setPhase("show");

    const skip = () => finish(0);

    const onKey = (event: KeyboardEvent) => {
      if (!event.metaKey && !event.ctrlKey && !event.altKey) {
        skip();
      }
    };

    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("wheel", skip, {
      once: true,
      passive: true,
    });
    window.addEventListener("touchmove", skip, {
      once: true,
      passive: true,
    });
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
      window.removeEventListener("keydown", onKey);

      timers.current.forEach((timer) => {
        window.clearTimeout(timer);
      });

      timers.current = [];
      root.style.overflow = "";
      if (root.getAttribute("data-intro-owner") === id) root.removeAttribute("data-intro-owner");
    };
  }, [finish]);

  if (phase === "checking" || phase === "gone") {
    return null;
  }

  return (
    <LoadingScreen
      className={cn(
        "mada-intro transition-opacity duration-500 ease-out",
        phase === "leaving" && "pointer-events-none opacity-0",
      )}
      onComplete={() => finish(HOLD_MS)}
      onError={() => finish(0, false)}
    />
  );
}
