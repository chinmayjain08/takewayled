import type { MetadataRoute } from 'next';
import { getAllProducts } from '@/lib/products';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts();
  const categories = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));

  return [
    ...['', '/products', '/catalogs', '/consulting', '/procurement', '/contact'].map((path) => ({
      url: `${SITE_URL}${path || '/'}`,
      priority: path === '' ? 1 : 0.8,
    })),
    ...categories.map((c) => ({ url: `${SITE_URL}/products?category=${encodeURIComponent(c)}`, priority: 0.7 })),
    ...products.map((p) => ({ url: `${SITE_URL}/products/${p.slug}`, priority: 0.6 })),
  ];
}
