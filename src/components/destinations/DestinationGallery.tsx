import Image from 'next/image';
import { cn } from '@/lib/cn';
import { RevealFrame } from '@/components/motion/Parallax';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  focal?: string;
}

export function DestinationGallery({ photos, label }: { photos: GalleryPhoto[]; label: string }) {
  const n = photos.length;
  if (n === 0) return null;

  const grid = {
    1: 'lg:grid-cols-12',
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3 lg:grid-rows-2',
    4: 'lg:grid-cols-2',
    5: 'lg:grid-cols-4 lg:grid-rows-2',
  }[Math.min(n, 5) as 1 | 2 | 3 | 4 | 5];

  const cell = (i: number) => {
    if (n === 1) return 'lg:col-span-8 lg:col-start-3 lg:aspect-[3/2]';
    if (n === 3 && i === 0) return 'lg:col-span-2 lg:row-span-2';
    if (n === 5 && i === 0) return 'lg:col-span-2 lg:row-span-2';
    if (n === 5) return 'lg:aspect-[4/3]';
    return 'lg:aspect-[3/2]';
  };

  return (
    <ul
      aria-label={label}
      className={cn(
        'flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]',
        'sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:gap-5',
        grid,
      )}
    >
      {photos.map((p, i) => (
        <li
          key={p.id}
          className={cn(
            'relative w-[84%] shrink-0 snap-start sm:w-auto',
            // Tablet: two even columns; an odd count lets the first frame take the full width.
            'aspect-[4/3] sm:aspect-[3/2]',
            n % 2 === 1 && n > 1 && i === 0 && 'sm:col-span-2 sm:aspect-[16/9]',
            n === 1 && 'sm:col-span-2',
            'lg:aspect-auto',
            cell(i),
          )}
        >
          <figure className="group/photo absolute inset-0">
            <RevealFrame from={i % 2 ? 'center' : 'bottom'} className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-card">
              <div data-reveal-media className="absolute inset-0">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={n === 1 ? '(min-width: 1024px) 66vw, 90vw' : '(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 84vw'}
                  quality={72}
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover/photo:scale-[1.04]"
                  style={{ objectPosition: p.focal ?? 'center' }}
                />
              </div>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-950/70 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4 text-white sm:p-5">
                <span className={cn('font-semibold leading-snug', n === 5 && i > 0 ? 'text-xs' : 'text-sm')}>{p.alt}</span>
              </figcaption>
            </RevealFrame>
          </figure>
        </li>
      ))}
    </ul>
  );
}
