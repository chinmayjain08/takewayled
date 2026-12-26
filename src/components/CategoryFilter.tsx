import Link from 'next/link';
import { CATEGORY_LABELS, mergeCategories } from '@/lib/categories';

interface CategoryFilterProps {
  currentCategory: string;
  search: string;
  /** Number of products per category. */
  counts: Record<string, number>;
}

export default function CategoryFilter({ currentCategory, search, counts }: CategoryFilterProps) {
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  const options = [
    { value: '', label: 'All Products', count: total },
    ...mergeCategories(Object.keys(counts))
      .filter((c) => counts[c])
      .map((c) => ({ value: c, label: CATEGORY_LABELS[c] || c, count: counts[c] })),
  ];

  const hrefFor = (category: string) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (search) params.set('search', search);
    const query = params.toString();
    return query ? `/products?${query}` : '/products';
  };

  return (
    <nav
      aria-label="Product categories"
      className="flex gap-2 items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
    >
      {options.map(({ value, label, count }) => {
        const active = currentCategory === value;
        return (
          <Link
            key={value || 'all'}
            href={hrefFor(value)}
            aria-current={active ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-200 ${
              active
                ? 'bg-cyan-600 dark:bg-cyan-400 text-white dark:text-zinc-950 font-bold shadow-cyan-glow'
                : 'bg-white dark:bg-zinc-900/90 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800'
            }`}
          >
            {label} ({count})
          </Link>
        );
      })}
    </nav>
  );
}
