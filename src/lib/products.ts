import fs from 'fs';
import path from 'path';
import { supabase } from '@/lib/supabaseClient';
import { PRODUCT_VARIANTS } from '@/data/productVariants';
import { Product, ProductVariant } from '@/types/product';

const DB_TIMEOUT_MS = 5000;

/** Bundled catalogue, used only when the database cannot be reached. */
function getLocalProducts(): Product[] {
  try {
    const filePath = path.join(process.cwd(), 'catalog_products.json');
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return parsed.map((p: any, idx: number) => ({
      id: p.id || `local-${idx}-${p.slug}`,
      created_at: p.created_at || '2026-10-01T00:00:00Z',
      ...p,
    }));
  } catch (e) {
    console.error('Error reading local catalog_products.json:', e);
    return [];
  }
}

export async function getAllProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
      .abortSignal(AbortSignal.timeout(DB_TIMEOUT_MS));
    if (!error && data) return data as Product[];
    console.error('Database error in getAllProducts:', error?.message);
  } catch (err) {
    console.error('Database connection error in getAllProducts:', err);
  }
  return getLocalProducts();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .abortSignal(AbortSignal.timeout(DB_TIMEOUT_MS))
      .maybeSingle();
    if (!error) return (data as Product) || null;
    console.error('Database error in getProductBySlug:', error.message);
  } catch (err) {
    console.error('Database connection error in getProductBySlug:', err);
  }
  return getLocalProducts().find((p) => p.slug === slug) || null;
}

/** Every word must appear somewhere in the product's searchable text. */
export function filterProducts(products: Product[], category: string, search: string): Product[] {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (category && p.category !== category) return false;
    if (words.length === 0) return true;
    const models = getEffectiveVariants(p).map((v) => `${v.model} ${v.wattage}`).join(' ');
    const text = [p.name, p.category, p.wattage, p.lumens, p.ip_rating, p.description, models].join(' ').toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

/** Models saved from the admin panel win; the bundled list covers products never edited there. */
export function getEffectiveVariants(product: Pick<Product, 'slug' | 'variants'>): ProductVariant[] {
  return Array.isArray(product.variants) ? product.variants : PRODUCT_VARIANTS[product.slug] || [];
}
