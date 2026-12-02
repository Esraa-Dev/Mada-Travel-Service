/**
 * Horizon page transition. Re-mounted on every navigation, so the CSS animation replays:
 * a gold horizon line draws across a navy screen, then the two halves part to reveal the page.
 * Pure CSS (no hydration dependency); disabled for reduced motion and for no-JS visitors.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="horizon-curtain">
        <span className="horizon-curtain__top" />
        <span className="horizon-curtain__bottom" />
        <span className="horizon-curtain__line" />
      </div>
      {children}
    </>
  );
}
