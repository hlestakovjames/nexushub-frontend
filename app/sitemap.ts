import type { MetadataRoute } from 'next';

const baseUrl = 'https://www.nexushubgroup.co.ke';

/**
 * Keep this list aligned with the routes that currently exist in app/(public).
 * Do not add planned, removed, or placeholder URLs: a sitemap should only
 * advertise pages that are intended to be publicly accessible and indexable.
 *
 * Dynamic project detail pages are intentionally omitted until their published
 * slugs can be sourced from project data. Leadership profiles are included
 * explicitly because their current slugs are generated in this route.
 */
const routes = [
  '/',
  '/about',
  '/about/our-story',
  '/about/mission-vision',
  '/about/our-approach',
  '/about/our-structure',
  '/about/our-values',
  '/about/leadership',
  '/about/leadership/hlestakov-james',
  '/about/leadership/raphael-ayoma',
  '/areas-of-focus',
  '/services',
  '/products',
  '/projects',
  '/publications',
  '/publications/introducing-assetpass',
  '/events',
  '/opportunities',
  '/resources',
  '/contact',
  '/privacy',
  '/terms',
] as const;

const priorityRoutes = new Set<string>([
  '/',
  '/about',
  '/areas-of-focus',
  '/services',
  '/products',
  '/projects',
  '/publications',
  '/events',
  '/opportunities',
  '/contact',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'monthly',
    priority: route === '/' ? 1 : priorityRoutes.has(route) ? 0.8 : 0.6,
  }));
}
