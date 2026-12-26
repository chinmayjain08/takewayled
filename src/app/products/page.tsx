import type { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';
import CategoryFilter from '@/components/CategoryFilter';
import { categoryTitle } from '@/lib/categories';
import { fitTitle } from '@/lib/seo';
import { filterProducts, getAllProducts } from '@/lib/products';
import { Search, Sliders, Zap, ShieldCheck } from 'lucide-react';

export const revalidate = 30; // ISR cache revalidation

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string | string[];
    search?: string | string[];
  }>;
}

async function readParams(params: ProductsPageProps['searchParams']) {
  const searchParams = await params;
  const first = (value?: string | string[]) => ((Array.isArray(value) ? value[0] : value) || '').trim();
  const category = first(searchParams.category);
  return { category: category === 'all' ? '' : category, search: first(searchParams.search).slice(0, 100) };
}

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const { category, search } = await readParams(searchParams);
  const known = category && (await getAllProducts()).some((p) => p.category === category);
  return {
    title: known ? fitTitle(`${categoryTitle(category)} Manufacturer in Jaipur`) : 'LED & Solar Lighting Products',
    description: known
      ? `${categoryTitle(category)} from TakewayLED, Jaipur. Compare models, wattage and IP ratings, and request a factory-direct bulk quotation.`
      : 'Solar street lights, floodlights, high bays, indoor and facade lighting from TakewayLED, Jaipur. Compare specifications and request a bulk quotation.',
    alternates: { canonical: known ? `/products?category=${encodeURIComponent(category)}` : '/products' },
    // Search results and unknown categories are not useful landing pages for Google.
    ...((search || (category && !known)) && { robots: { index: false, follow: true } }),
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category: currentCategory, search: searchQuery } = await readParams(searchParams);
  const allProducts = await getAllProducts();
  const products = filterProducts(allProducts, currentCategory, searchQuery);
  const counts: Record<string, number> = {};
  filterProducts(allProducts, '', searchQuery).forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="mb-10 space-y-4">
        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
          <Zap className="w-4 h-4" />
          <span>Commercial &amp; Industrial Catalog</span>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-mono tracking-tight uppercase">
              {currentCategory || 'All LED & Solar Lighting Products'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 max-w-2xl">
              Factory direct commercial lighting fixtures engineered with Grade-A LED arrays, Mean Well / Inventronics drivers, and IP65/IP66 weatherproof rated housings.
            </p>
          </div>
          <div className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-mono text-slate-700 dark:text-zinc-300 shadow-sm dark:shadow-none">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 mr-2" />
            Showing <strong className="text-cyan-600 dark:text-cyan-400 mx-1">{products.length}</strong> Models Available
          </div>
        </div>

        <form action="/products" role="search" className="flex gap-2 max-w-xl">
          {currentCategory && <input type="hidden" name="category" value={currentCategory} />}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
            <input
              key={searchQuery}
              type="search"
              name="search"
              defaultValue={searchQuery}
              maxLength={100}
              aria-label="Search products"
              placeholder="Search by name, model or wattage"
              className="w-full bg-white dark:bg-zinc-950 border border-slate-300 dark:border-zinc-800 rounded-lg pl-9 pr-3 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400"
            />
          </div>
          <button
            type="submit"
            className="px-5 rounded-lg text-xs font-mono font-bold text-white dark:text-zinc-950 bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-400 dark:hover:bg-cyan-300 transition-colors"
          >
            Search
          </button>
        </form>

        {/* Filters */}
        <div className="pt-6 border-t border-slate-200 dark:border-zinc-800/80 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          <CategoryFilter currentCategory={currentCategory} search={searchQuery} counts={counts} />

          {/* Quick Filter Info */}
          <div className="hidden md:flex shrink-0 items-center space-x-3 text-xs font-mono text-slate-500 dark:text-zinc-400">
            <span className="inline-flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 mr-1" />
              100% Tested Prior to Shipment
            </span>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="glass-panel p-16 text-center rounded-2xl border border-slate-200 dark:border-zinc-800 space-y-4">
          <Sliders className="w-12 h-12 text-slate-400 dark:text-zinc-600 mx-auto" />
          <h3 className="text-lg font-mono font-bold text-slate-900 dark:text-white">No Luminaires Found</h3>
          <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-md mx-auto">
            No products match the selected criteria. Try selecting another category or view all fixtures.
          </p>
          <a
            href="/products"
            className="inline-block px-5 py-2.5 rounded-lg text-xs font-mono font-bold text-white dark:text-zinc-950 bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-400 dark:hover:bg-cyan-300"
          >
            Reset Filters
          </a>
        </div>
      )}
    </div>
  );
}
