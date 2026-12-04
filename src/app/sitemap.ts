import type { MetadataRoute } from 'next';
import { games, SITE } from '@/data/games';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [{ url: SITE + '/', lastModified: now, priority: 1 }, ...games.map((g) => ({ url: `${SITE}/games/${g.slug}/`, lastModified: now, priority: g.live ? 0.9 : 0.6 }))];
}
