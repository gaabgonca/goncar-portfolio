/**
 * Shipped-app data for the portfolio.
 *
 * Icons for the three iOS apps are fetched AT BUILD TIME from Apple's
 * official iTunes Lookup API (https://itunes.apple.com/lookup) so the
 * artwork is always the real, current App Store icon — nothing is
 * invented or hotlinked from a scraped guess.
 *
 * The Play Store does not offer a public metadata API, so the
 * Auction.com icon URL was taken directly from the live Play listing
 * (og:image / icon of https://play.google.com/store/apps/details?id=com.auction.resi.buyer).
 * If Google rotates that CDN URL, the card degrades gracefully to a
 * monogram tile — it never shows a broken image.
 */

export interface ShippedApp {
  id: string;
  name: string;
  client: string;
  company: string;
  role: string;
  period: string;
  platform: 'iOS' | 'Android';
  aiLevel: 0 | 1 | 2 | 3;
  aiLevelLabel: string;
  impact: string;
  stack: string[];
  storeUrl: string;
  storeLabel: string;
  /** Real store artwork, resolved at build time. Null → monogram fallback. */
  iconUrl: string | null;
  /** Monogram + brand tint used when no artwork could be fetched. */
  monogram: string;
  tint: string;
}

interface LookupSpec {
  appleId: string;
  country: string;
}

const APPLE_LOOKUPS: Record<string, LookupSpec> = {
  flowers: { appleId: '457699767', country: 'us' },
  edible: { appleId: '6741436483', country: 'co' },
  sezzle: { appleId: '1434922495', country: 'us' },
};

async function fetchAppleIcon(spec: LookupSpec): Promise<string | null> {
  try {
    const res = await fetch(
      `https://itunes.apple.com/lookup?id=${spec.appleId}&country=${spec.country}`,
      { signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return null;
    const data = await res.json();
    const artwork: string | undefined = data?.results?.[0]?.artworkUrl512;
    return artwork ?? null;
  } catch {
    // Offline / blocked network during build → monogram fallback.
    return null;
  }
}

// Icon URL captured from the live Play Store listing (July 2026).
const AUCTION_PLAY_ICON =
  'https://play-lh.googleusercontent.com/1HTcYqrFlqlHabdfwIyJna4QuTgf-Ve_m7Tk4LLG2L0cPS22z5wQfGyBjrkSWtBCm-xFshxKhS3l7gFUEJiyuQ=w512-h512';

export async function getShippedApps(): Promise<ShippedApp[]> {
  const [flowersIcon, edibleIcon, sezzleIcon] = await Promise.all([
    fetchAppleIcon(APPLE_LOOKUPS.flowers),
    fetchAppleIcon(APPLE_LOOKUPS.edible),
    fetchAppleIcon(APPLE_LOOKUPS.sezzle),
  ]);

  return [
    {
      id: 'flowers',
      name: '1800Flowers',
      client: '1-800-Flowers.com',
      company: 'Techunting',
      role: 'Senior Full Stack React Native Engineer',
      period: 'Mar 2026 — Present',
      platform: 'iOS',
      aiLevel: 3,
      aiLevelLabel: 'AI-driven development',
      impact:
        'Leading the AI-driven development initiative for the retail app — architecting mobile features with Zustand and React Navigation while raising team velocity with Codex-assisted workflows.',
      stack: ['React Native', 'TypeScript', 'Zustand', 'React Navigation'],
      storeUrl:
        'https://apps.apple.com/us/app/1800flowers-shop-gifts-more/id457699767',
      storeLabel: 'App Store',
      iconUrl: flowersIcon,
      monogram: '18',
      tint: '#7B2D8B',
    },
    {
      id: 'edible',
      name: 'Edible Arrangements',
      client: 'Edible Arrangements',
      company: 'Lean Tech',
      role: 'Senior Full Stack React Native Engineer',
      period: 'Mar 2025 — Jul 2025',
      platform: 'iOS',
      aiLevel: 2,
      aiLevelLabel: 'AI-assisted development',
      impact:
        'Led the greenfield build of the e-commerce app with React Native + Expo, Zustand and TanStack Query — mobile transactions grew 25% within three months of launch.',
      stack: ['React Native', 'Expo', 'Zustand', 'TanStack Query'],
      storeUrl: 'https://apps.apple.com/co/app/edible/id6741436483',
      storeLabel: 'App Store',
      iconUrl: edibleIcon,
      monogram: 'E',
      tint: '#C0272D',
    },
    {
      id: 'sezzle',
      name: 'Sezzle',
      client: 'Buy now, pay later',
      company: 'Sezzle',
      role: 'Full Stack React Native Engineer',
      period: 'Jul 2024 — Feb 2025',
      platform: 'iOS',
      aiLevel: 1,
      aiLevelLabel: 'Early AI adoption',
      impact:
        'Worked on a BNPL app used by millions across the US and Canada — centralized state with Redux/Zustand and reworked the Shop and product-detail experience, lifting repeat purchases 15%.',
      stack: ['React Native', 'Redux', 'Zustand', 'TypeScript'],
      storeUrl:
        'https://apps.apple.com/us/app/sezzle-buy-now-pay-later/id1434922495',
      storeLabel: 'App Store',
      iconUrl: sezzleIcon,
      monogram: 'S',
      tint: '#8A5CF6',
    },
    {
      id: 'auction',
      name: 'Auction.com',
      client: 'Auction.com · RESI Buyer',
      company: 'Mahisoft',
      role: 'Android Engineer',
      period: 'Dec 2021 — Feb 2023',
      platform: 'Android',
      aiLevel: 0,
      aiLevelLabel: 'Manual development',
      impact:
        'Migrated the legacy real-estate marketplace codebase to Kotlin and integrated GraphQL, improving API response performance by roughly 30%.',
      stack: ['Kotlin', 'GraphQL', 'Retrofit', 'Jenkins'],
      storeUrl:
        'https://play.google.com/store/apps/details?id=com.auction.resi.buyer&hl=en',
      storeLabel: 'Google Play',
      iconUrl: AUCTION_PLAY_ICON,
      monogram: 'A',
      tint: '#0B5FFF',
    },
  ];
}
