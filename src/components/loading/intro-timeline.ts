/**
 * Framework-free timeline for the MADA intro. Every frame is a pure function of time `t` (ms), so it can be
 * skipped, finalised, or re-run without drift. It animates the ORIGINAL logo artwork only through its wrapper
 * groups (masks, one transform, opacities); no artwork path is ever redrawn or altered.
 */
export const T = {
  blue: [150, 1350],     // M -> infinity ribbon is drawn
  band: [900, 1550],     // gold band inside the infinity
  flight: [1100, 2350],  // plane flies the swoosh; the swoosh is drawn behind it
  word: [2000, 2180, 2340] as const, // MADA, TRAVEL |, Arabic
  wordDur: 700,
  done: 3050,
} as const;
const LAG = 95; // px the gold trail stays behind the plane's centre

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const seg = (t: number, [a, b]: readonly [number, number]) => clamp((t - a) / (b - a));

export interface IntroTimeline {
  /** Starts the rAF loop. `onDone` fires once when the animation (not the hold) has completed. */
  play(onDone: () => void): void;
  /** Jump to the exact original logo (masks removed). Safe to call repeatedly. */
  finalize(): void;
  dispose(): void;
}

export function mountIntroTimeline(stage: HTMLElement): IntroTimeline | null {
  const q = <E extends Element = SVGElement>(id: string) => stage.querySelector<E>("#" + id);
  const blueMask = q<SVGPathElement>("intro-p-blue"), swMask = q<SVGPathElement>("intro-p-sw"), bandMask = q<SVGPathElement>("intro-p-band");
  const flight = q<SVGPathElement>("intro-flight"), plane = q("intro-plane");
  const words = [q("intro-w1"), q("intro-w2"), q("intro-w3")];
  const gBlue = q("intro-blue"), gGold = q("intro-gold");
  if (!blueMask || !swMask || !bandMask || !flight || !plane || !gBlue || !gGold || words.some((w) => !w)) {
    if (process.env.NODE_ENV !== "production") {
      const missing = ["intro-p-blue", "intro-p-sw", "intro-p-band", "intro-flight", "intro-plane", "intro-blue", "intro-gold", "intro-w1", "intro-w2", "intro-w3"].filter((id) => !stage.querySelector("#" + id));
      console.warn("[MADA intro] public/brand/intro-logo.svg is not the animated intro SVG. Missing ids: " + missing.join(", "));
    }
    return null;
  }

  const lb = blueMask.getTotalLength(), ls = swMask.getTotalLength(), ln = bandMask.getTotalLength();
  const lf = flight.getTotalLength();
  const approach = Number(flight.dataset.approach ?? 0);
  const cx = Number(flight.dataset.cx), cy = Number(flight.dataset.cy);
  for (const [el, len] of [[blueMask, lb], [swMask, ls], [bandMask, ln]] as const) el.setAttribute("stroke-dasharray", String(len));

  const angleAt = (d: number) => {
    const a = flight.getPointAtLength(Math.max(0, d - 12)), b = flight.getPointAtLength(Math.min(lf, d + 12));
    return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  };
  const endAngle = angleAt(lf);
  let raf = 0, finished = false, disposed = false;

  const render = (t: number) => {
    blueMask.setAttribute("stroke-dashoffset", String(lb * (1 - easeInOut(seg(t, T.blue)))));
    bandMask.setAttribute("stroke-dashoffset", String(ln * (1 - easeOut(seg(t, T.band)))));
    const pf = easeInOut(seg(t, T.flight)), d = pf * lf;
    const reveal = Math.min(ls, Math.max(0, d - approach - LAG));
    swMask.setAttribute("stroke-dashoffset", String(ls - reveal));
    if (pf > 0) {
      const p = flight.getPointAtLength(d);
      const delta = ((angleAt(d) - endAngle + 540) % 360) - 180; // bank relative to the plane's final pose
      plane.setAttribute("opacity", "1");
      plane.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${delta.toFixed(2)}) translate(${-cx} ${-cy})`);
    }
    words.forEach((w, i) => {
      const p = easeOut(clamp((t - T.word[i]) / T.wordDur));
      const dx = i === 0 ? -26 * (1 - p) : i === 2 ? 26 * (1 - p) : 0, dy = i === 1 ? 14 * (1 - p) : 0;
      w!.setAttribute("opacity", p.toFixed(3));
      w!.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
    });
  };

  const finalize = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    gBlue.removeAttribute("mask");
    gGold.removeAttribute("mask");
    plane.setAttribute("opacity", "1");
    plane.removeAttribute("transform");
    words.forEach((w) => { w!.setAttribute("opacity", "1"); w!.removeAttribute("transform"); });
  };

  return {
    play(onDone) {
      const start = performance.now();
      const tick = (now: number) => {
        if (disposed || finished) return;
        const t = now - start;
        if (t >= T.done) { finalize(); onDone(); return; }
        render(t);
        raf = requestAnimationFrame(tick);
      };
      render(0);
      raf = requestAnimationFrame(tick);
    },
    finalize,
    dispose() { disposed = true; cancelAnimationFrame(raf); },
  };
}
