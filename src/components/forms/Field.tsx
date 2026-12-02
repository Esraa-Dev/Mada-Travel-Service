import { TriangleAlert } from 'lucide-react';
import { tr, type Locale} from '@/lib/i18n';
import { ui } from '@/lib/ui';

/** Labelled form field with error messaging wired for screen readers. */
export function Field({
  name,
  label,
  error,
  optional,
  locale,
  children,
  className = '',
}: {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  locale: Locale
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        {optional && <span className="text-xs opacity-80">{tr(ui.common.optional, locale)}</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-err`} role="alert" className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-gold-100 px-2 py-1 text-xs font-semibold text-gold-800">
          <TriangleAlert size={13} aria-hidden="true" className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/** Spread onto inputs: id/name + aria wiring. */
export const fieldProps = (name: string, error?: string) => ({
  id: name,
  name,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${name}-err` : undefined,
  className: 'field',
});
