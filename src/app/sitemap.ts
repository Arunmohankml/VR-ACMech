import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '../data/blogs';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vractechnicians.example.com';

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/services',
    '/track',
    '/blogs',
    '/contact',
  ].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: 'weekly',
      priority: route === '' ? 1 : 0.8,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
