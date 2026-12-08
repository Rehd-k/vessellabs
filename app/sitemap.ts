import type { MetadataRoute } from 'next';
import { FLEET } from '@/lib/commerce/catalogue';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jointhevessel.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/products',
    '/industries',
    '/configure',
    '/contact',
    '/about',
    '/privacy',
    '/terms',
  ];

  return [
    ...routes.map((route) => ({
      url: `${baseUrl}${route}`,
    })),
    ...FLEET.map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
    })),
  ];
}
