/**
 * "Build your trip" icon (approved): a route leaving a start point and ending in a "+" — create your own route.
 * Drawn on Lucide's 24px grid with the same 2px round stroke, so it matches the site's other icons.
 * Mirrors in right-to-left layouts so the route reads in the direction of the text.
 */
export function RoutePlusIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`rtl:-scale-x-100 ${className}`}
    >
      <path className="route-path" pathLength={1} d="M9 5h8.5a3.5 3.5 0 0 1 0 7h-11a3.5 3.5 0 0 0 0 7H13" />
      <circle cx="6" cy="5" r="3" />
      <path d="M19 16v6" />
      <path d="M16 19h6" />
    </svg>
  );
}
