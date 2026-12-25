import { getAdminSupabase } from '@/lib/supabaseServer';
import { CatalogFile } from '@/types/product';

export const CATALOG_BUCKET = 'catalog-pdfs';

/** "solar-range-2026-1766650000000.pdf" -> "Solar Range 2026" */
function titleFromFileName(name: string): string {
  const base = name.replace(/\.pdf$/i, '').replace(/-\d{13}$/, '').replace(/[-_]+/g, ' ').trim();
  return base.replace(/\b[a-z]/g, (c) => c.toUpperCase()) || name;
}

/** Catalogues uploaded in the admin panel. Product spec sheets live in the specs/ folder and are left out. */
export async function listUploadedCatalogs(): Promise<CatalogFile[]> {
  try {
    const storage = getAdminSupabase().storage.from(CATALOG_BUCKET);
    const { data, error } = await storage.list('', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } });
    if (error) throw error;
    return (data || [])
      .filter((file) => file.id && /\.pdf$/i.test(file.name))
      .map((file) => ({
        name: file.name,
        title: titleFromFileName(file.name),
        id: file.id,
        created_at: file.created_at,
        updated_at: file.updated_at,
        metadata: file.metadata,
        publicUrl: storage.getPublicUrl(file.name).data.publicUrl,
      }));
  } catch (err) {
    console.error('Error listing catalog PDFs:', err);
    return [];
  }
}
