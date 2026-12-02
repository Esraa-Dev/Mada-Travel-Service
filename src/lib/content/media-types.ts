import type { DestinationSlug, Language } from './types';

export interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: Language;
  /** CSS object-position for art direction, e.g. "50% 35%". */
  focal?: string;
  destination?: DestinationSlug;
}
