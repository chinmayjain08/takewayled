import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/adminSession';
import { listUploadedCatalogs } from '@/lib/catalogFiles';
import { getEffectiveVariants } from '@/lib/products';
import { getAdminSupabase } from '@/lib/supabaseServer';
import { Product, Rfq } from '@/types/product';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!(await isAdmin())) {
    redirect('/admin/login');
  }

  const supabase = getAdminSupabase();
  const [products, rfqs, variantsProbe, catalogs] = await Promise.all([
    supabase.from('products').select('*').order('created_at', { ascending: false }),
    supabase.from('rfqs').select('*').order('created_at', { ascending: false }),
    supabase.from('products').select('variants').limit(1),
    listUploadedCatalogs(),
  ]);

  const loadError = products.error || rfqs.error;
  if (loadError) {
    console.error('Error loading admin data:', loadError);
  }

  return (
    <AdminDashboard
      initialProducts={((products.data as Product[]) || []).map((p) => ({ ...p, variants: getEffectiveVariants(p) }))}
      initialCatalogs={catalogs}
      initialRfqs={(rfqs.data as Rfq[]) || []}
      loadError={loadError ? 'Could not load data from the database. Check that the Supabase project is active.' : null}
      needsVariantsSetup={variantsProbe.error?.code === '42703'}
    />
  );
}
