import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/config/site';
import { servicesList } from '@/data/services';
import { portfolioProjects } from '@/data/portfolio';
import { insightsArticles } from '@/data/insights';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-12-04');

  const staticRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/invenpro', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/solutions', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/portfolio', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/insights', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
  ];

  const serviceRoutes = servicesList.map((service) => ({
    url: absoluteUrl(`/${service.slug}`),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const portfolioRoutes = portfolioProjects.map((project) => ({
    url: absoluteUrl(`/portfolio/${project.slug}`),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const insightRoutes = insightsArticles.map((article) => ({
    url: absoluteUrl(`/insights/${article.slug}`),
    lastModified: new Date(article.publishedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceRoutes,
    ...portfolioRoutes,
    ...insightRoutes,
  ];
}
