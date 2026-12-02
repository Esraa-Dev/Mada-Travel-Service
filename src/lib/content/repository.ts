import { destinations } from './destinations';
import { packages, pricingInbox } from './packages';
import { offers, testimonials } from './offers';
import { guides } from './guides';
import type { Destination, Guide, Offer, PricingInboxItem, Testimonial, TravelPackage } from './types';

/**
 * Data-access boundary. The public site and the admin dashboard only talk to a
 * `ContentRepository`. Today it is backed by the typed seed files (read-only, bundled at
 * build time). To connect a real backend, implement this interface with API/DB calls
 * (see docs/BACKEND_INTEGRATION.md) and swap `getRepository()`. No component changes needed.
 */
export interface ContentSnapshot {
  destinations: Destination[];
  packages: TravelPackage[];
  offers: Offer[];
  guides: Guide[];
  testimonials: Testimonial[];
  pricingInbox: PricingInboxItem[];
}

export interface ContentRepository {
  readonly kind: 'seed' | 'remote';
  readonly writable: boolean;
  snapshot(): Promise<ContentSnapshot>;
}

const seedRepository: ContentRepository = {
  kind: 'seed',
  writable: false,
  async snapshot() {
    return structuredClone({ destinations, packages, offers, guides, testimonials, pricingInbox });
  },
};

export function getRepository(): ContentRepository {
  return seedRepository;
}
