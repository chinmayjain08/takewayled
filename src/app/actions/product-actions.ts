'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/adminSession';
import { CATALOG_BUCKET } from '@/lib/catalogFiles';
import { getEffectiveVariants } from '@/lib/products';
import { getAdminSupabase } from '@/lib/supabaseServer';
import { Product, ProductVariant } from '@/types/product';

const IMAGE_BUCKET = 'product-images';
const PLACEHOLDER_IMAGE = '/logo/logo-full.png';
const RFQ_STATUSES = ['New', 'In Progress', 'Quoted', 'Closed'];
const VARIANT_FIELDS = [
  'model', 'name', 'wattage', 'capacity', 'dimensions', 'ledSpec',
  'solarPanel', 'battery', 'outputs', 'specialFeature', 'image_url',
] as const;
const IMAGE_TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
const NEEDS_MIGRATION =
  'Model details were not saved because the database is missing the "variants" column. Run supabase/add-product-variants.sql in the Supabase SQL Editor.';

type Result<T = {}> = ({ success: true; warning?: string } & T) | { success: false; error: string };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

function fail(context: string, error: unknown): { success: false; error: string } {
  console.error(`${context}:`, error);
  const e = error as { code?: string; message?: string };
  if (e?.code === '23505') return { success: false, error: 'Another product already uses this slug. Choose a different one.' };
  return { success: false, error: e?.message || context };
}

/** Only site-relative paths and http(s) links are allowed, so a link can never run script. */
function safeUrl(value: string, label: string): string {
  if (!value || /^\/(?!\/)/.test(value) || /^https?:\/\//i.test(value)) return value;
  throw new Error(`${label} must start with https:// or /`);
}

function parseVariants(raw: string): ProductVariant[] {
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error('Model details are not valid.');
  const variants = parsed.slice(0, 50).map((item) => {
    const clean: Partial<ProductVariant> = {};
    for (const key of VARIANT_FIELDS) {
      const value = item?.[key];
      if (typeof value === 'string' && value.trim()) clean[key] = value.trim().slice(0, 500);
    }
    if (!clean.model || !clean.wattage) throw new Error('Every model needs a model code and a wattage.');
    clean.image_url = safeUrl(clean.image_url || '', 'Model image') || undefined;
    return { ...clean, name: clean.name || clean.model, capacity: clean.capacity || '' } as ProductVariant;
  });
  if (new Set(variants.map((v) => v.model)).size !== variants.length) throw new Error('Model codes must be unique.');
  return variants;
}

function parseProduct(formData: FormData) {
  const product = {
    name: text(formData, 'name'),
    category: text(formData, 'category'),
    wattage: text(formData, 'wattage'),
    lumens: text(formData, 'lumens'),
    ip_rating: text(formData, 'ip_rating'),
    description: text(formData, 'description'),
    image_url: safeUrl(text(formData, 'image_url'), 'Image URL'),
    catalog_pdf_url: safeUrl(text(formData, 'catalog_pdf_url'), 'PDF link') || null,
    is_featured: ['true', 'on'].includes(text(formData, 'is_featured')),
  };
  if (!product.name || !product.category) throw new Error('Name and category are required.');
  return product;
}

/**
 * The product page shows the selected model's photo and specs, so carry a change made to the
 * main fields over to models that were still using the old values.
 */
function syncVariants(variants: ProductVariant[], before: Product, after: ReturnType<typeof parseProduct>) {
  const old = getEffectiveVariants(before);
  return variants.map((v) => {
    const next = { ...v };
    const single = variants.length === 1 && old.length === 1;
    const imageUntouched = v.image_url === before.image_url || (single && v.image_url === old[0].image_url);
    if (after.image_url && after.image_url !== before.image_url && imageUntouched) next.image_url = after.image_url;
    if (single && after.wattage !== before.wattage && v.wattage === old[0].wattage) next.wattage = after.wattage;
    if (single && after.lumens !== before.lumens && v.capacity === old[0].capacity) next.capacity = after.lumens;
    return next;
  });
}

const isMissingVariantsColumn = (error: { code?: string; message?: string } | null) =>
  !!error && (error.code === 'PGRST204' || error.code === '42703') && /variants/.test(error.message || '');

function revalidateCatalog(...slugs: string[]) {
  ['/', '/products', '/catalogs', '/admin', '/sitemap.xml'].forEach((p) => revalidatePath(p));
  slugs.forEach((slug) => revalidatePath(`/products/${slug}`));
}

export async function createProduct(formData: FormData): Promise<Result> {
  try {
    await requireAdmin();
    const supabase = getAdminSupabase();
    const product = parseProduct(formData);
    const slug = slugify(text(formData, 'slug') || product.name);
    if (!slug) throw new Error('Please enter a slug using letters or numbers.');
    const variants = parseVariants(text(formData, 'variants_json'));
    const row = { ...product, slug, image_url: product.image_url || PLACEHOLDER_IMAGE };

    let warning: string | undefined;
    let { error } = await supabase.from('products').insert({ ...row, variants });
    if (isMissingVariantsColumn(error)) {
      ({ error } = await supabase.from('products').insert(row));
      if (variants.length > 0) warning = NEEDS_MIGRATION;
    }
    if (error) throw error;

    revalidateCatalog(slug);
    return { success: true, warning };
  } catch (error) {
    return fail('Failed to create product', error);
  }
}

export async function updateProduct(id: string, formData: FormData): Promise<Result> {
  try {
    await requireAdmin();
    const supabase = getAdminSupabase();
    const { data, error: readError } = await supabase.from('products').select('*').eq('id', id).single();
    if (readError) throw readError;
    const before = data as Product;

    const product = parseProduct(formData);
    // Keep the existing address when the field is cleared, so links and search rankings survive.
    const slug = slugify(text(formData, 'slug')) || before.slug;
    const variants = syncVariants(parseVariants(text(formData, 'variants_json')), before, product);
    const row = { ...product, slug, image_url: product.image_url || before.image_url };

    let warning: string | undefined;
    let { error } = await supabase.from('products').update({ ...row, variants }).eq('id', id);
    if (isMissingVariantsColumn(error)) {
      // Bundled model details are looked up by slug, so renaming would detach them.
      if (slug !== before.slug) throw new Error(`The slug cannot be changed yet. ${NEEDS_MIGRATION}`);
      ({ error } = await supabase.from('products').update(row).eq('id', id));
      const unchanged = parseVariants(JSON.stringify(getEffectiveVariants(before)));
      if (JSON.stringify(variants) !== JSON.stringify(unchanged)) warning = NEEDS_MIGRATION;
    }
    if (error) throw error;

    revalidateCatalog(before.slug, slug);
    return { success: true, warning };
  } catch (error) {
    return fail('Failed to update product', error);
  }
}

export async function deleteProduct(id: string): Promise<Result> {
  try {
    await requireAdmin();
    const { data, error } = await getAdminSupabase().from('products').delete().eq('id', id).select('slug');
    if (error) throw error;
    revalidateCatalog(...(data || []).map((p) => p.slug));
    return { success: true };
  } catch (error) {
    return fail('Failed to delete product', error);
  }
}

/**
 * Issues a one-time upload link so the browser sends the file straight to storage.
 * Sending files through a server action fails above about 1 MB.
 */
export async function createUploadUrl(input: {
  kind: 'image' | 'spec' | 'catalog';
  title: string;
  type: string;
}): Promise<Result<{ bucket: string; path: string; token: string; publicUrl: string }>> {
  try {
    await requireAdmin();
    const isImage = input.kind === 'image';
    const ext = isImage ? IMAGE_TYPES[input.type] : input.type === 'application/pdf' ? 'pdf' : undefined;
    if (!ext) throw new Error(isImage ? 'Please use a JPG, PNG or WebP image.' : 'Please select a PDF file.');

    const bucket = isImage ? IMAGE_BUCKET : CATALOG_BUCKET;
    const base = slugify(input.title.replace(/\.pdf$/i, '')) || 'file';
    const path = `${input.kind === 'spec' ? 'specs/' : ''}${base}-${Date.now()}.${ext}`;
    const storage = getAdminSupabase().storage.from(bucket);
    const { data, error } = await storage.createSignedUploadUrl(path);
    if (error) throw error;
    return { success: true, bucket, path, token: data.token, publicUrl: storage.getPublicUrl(path).data.publicUrl };
  } catch (error) {
    return fail('Failed to prepare upload', error);
  }
}

/** Shows a newly uploaded catalogue on the public page straight away. */
export async function publishCatalogs(): Promise<Result> {
  try {
    await requireAdmin();
    revalidatePath('/catalogs');
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    return fail('Failed to refresh catalogues', error);
  }
}

export async function deleteCatalogPdf(fileName: string): Promise<Result> {
  try {
    await requireAdmin();
    const { error } = await getAdminSupabase().storage.from(CATALOG_BUCKET).remove([fileName]);
    if (error) throw error;
    revalidatePath('/catalogs');
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    return fail('Failed to delete PDF', error);
  }
}

export async function updateRfqStatus(id: string, status: string): Promise<Result> {
  try {
    await requireAdmin();
    if (!RFQ_STATUSES.includes(status)) throw new Error('Unknown status.');
    const { error } = await getAdminSupabase().from('rfqs').update({ status }).eq('id', id);
    if (error) throw error;
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    return fail('Failed to update status', error);
  }
}

export async function deleteRfq(id: string): Promise<Result> {
  try {
    await requireAdmin();
    const { error } = await getAdminSupabase().from('rfqs').delete().eq('id', id);
    if (error) throw error;
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    return fail('Failed to delete RFQ', error);
  }
}
