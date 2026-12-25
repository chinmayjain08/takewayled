import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import JsonLd from '@/components/seo/JsonLd';
import ProductDetailInteractive from '@/components/ProductDetailInteractive';
import { getEffectiveVariants, getProductBySlug } from '@/lib/products';
import { productTitle } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { Product } from '@/types/product';

export const revalidate = 30;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

const ALIAS_MAP: Record<string, string> = {
  'takeway-mini-solar-street-light-series': 'takeway-mini-solar-street-light-9w',
  'takeway-aero-series-solar-street-light': 'takeway-aero-series-solar-street-light-35w',
  'takeway-aero-plus-solar-street-light': 'takeway-aero-plus-solar-street-light-35w',
  'takeway-king-series-solar-street-light': 'takeway-king-series-solar-street-light-45w',
  'takeway-optical-lens-solar-street-light': 'takeway-optical-lens-solar-street-light-35w',
  'takeway-space-series-solar-street-light': 'takeway-space-series-solar-street-light-35w',
  'takeway-single-body-solar-street-light': 'takeway-single-body-solar-street-light-20w',
  'takeway-double-body-solar-street-light': 'takeway-double-body-solar-street-light-25w',
  'takeway-star-series-solar-street-light': 'takeway-star-series-solar-street-light-15w',
  'takeway-lens-solar-flood-light': 'takeway-lens-solar-flood-light-30w',
  'takeway-sky-light-solar-floodlight': 'takeway-sky-light-solar-floodlight-30w',
  'takeway-foldable-solar-flood-light': 'takeway-foldable-solar-flood-light-15w',
  'takeway-portable-solar-camping-light': 'takeway-portable-solar-camping-light-100w',
  'takeway-metal-body-solar-inverter-200w': 'takeway-metal-body-solar-inverter-600w',
  'takeway-metal-body-solar-inverter-300w': 'takeway-metal-body-solar-inverter-600w',
  'takeway-metal-body-solar-inverter-series': 'takeway-metal-body-solar-inverter-600w',
  'takeway-abs-solar-inverter-600w': 'takeway-abs-solar-inverter-1200w',
  'takeway-abs-solar-inverter-series': 'takeway-abs-solar-inverter-1200w',
  'takeway-4g-single-lens-solar-cctv-camera': 'takeway-4g-dual-lens-solar-cctv-camera',
  'takeway-solar-cctv-3real-zoom-camera': 'takeway-solar-cctv-5real-zoom-camera',
  'takeway-semi-integrated-solar-street-light-30w': 'takeway-semi-integrated-solar-street-light-50w',
};

const findProduct = cache(async (slug: string): Promise<Product | null> => {
  const product = await getProductBySlug(slug);
  if (product || !ALIAS_MAP[slug]) return product;
  return getProductBySlug(ALIAS_MAP[slug]);
});

function summarize(text: string, max = 155): string {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  return clean.length <= max ? clean : `${clean.slice(0, max).replace(/\s+\S*$/, '')}…`;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await findProduct(slug);
  if (!product) return { title: 'Product not found', robots: { index: false } };

  const description = summarize(product.description);
  const url = `/products/${product.slug}`;
  return {
    title: productTitle(product.name),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'TakewayLED',
      title: product.name,
      description,
      url,
      images: product.image_url ? [product.image_url] : ['/logo/logo-full.png'],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await findProduct(slug);
  if (!product) notFound();

  const variants = getEffectiveVariants(product);
  const absolute = (path: string) => new URL(path, SITE_URL).toString();
  const categoryUrl = absolute(`/products?category=${encodeURIComponent(product.category)}`);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.description,
          category: product.category,
          url: absolute(`/products/${product.slug}`),
          ...(product.image_url && { image: absolute(product.image_url) }),
          ...(variants.length > 0 && { model: variants.map((v) => v.model) }),
          brand: { '@type': 'Brand', name: 'TakewayLED' },
          manufacturer: { '@id': `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { name: 'Home', item: absolute('/') },
            { name: 'Products', item: absolute('/products') },
            { name: product.category, item: categoryUrl },
            { name: product.name, item: absolute(`/products/${product.slug}`) },
          ].map((entry, i) => ({ '@type': 'ListItem', position: i + 1, ...entry })),
        }}
      />
      <ProductDetailInteractive key={product.slug} product={product} variants={variants} />
    </>
  );
}
