'use server';

import { revalidatePath } from 'next/cache';
import { getAdminSupabase } from '@/lib/supabaseServer';
import { RFQ_WHATSAPP_NUMBER } from '@/lib/site';

const GENERIC_ERROR = 'We could not submit your inquiry. Please try again or message us on WhatsApp.';

function field(formData: FormData, name: string, max: number): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

/** Public action: this is the only write that does not require an admin session. */
export async function submitRfq(formData: FormData) {
  // Hidden field that people never see; only bots fill it in.
  if (field(formData, 'fax_confirm', 10)) return { success: false as const, error: GENERIC_ERROR };

  const company_name = field(formData, 'company_name', 200);
  const contact_name = field(formData, 'contact_name', 120);
  const email = field(formData, 'email', 200);
  const phone = field(formData, 'phone', 40);
  const category = field(formData, 'category', 120) || 'General Inquiry';
  const quantity = field(formData, 'quantity', 120) || 'Not specified';
  const project_details = field(formData, 'project_details', 4000);

  if (!company_name || !contact_name || !email || !phone) {
    return { success: false as const, error: 'Please fill in all required fields.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false as const, error: 'Please enter a valid email address.' };
  }
  if (phone.replace(/\D/g, '').length < 7) {
    return { success: false as const, error: 'Please enter a valid phone number.' };
  }

  try {
    const { data, error } = await getAdminSupabase()
      .from('rfqs')
      .insert({ company_name, contact_name, email, phone, category, quantity, project_details, status: 'New' })
      .select('id, company_name')
      .single();
    if (error) throw error;

    const msg =
      `*New B2B RFQ Inquiry (TakewayLED)*\n` +
      `*Company:* ${company_name}\n` +
      `*Contact:* ${contact_name}\n` +
      `*Phone:* ${phone}\n` +
      `*Email:* ${email}\n` +
      `*Category:* ${category}\n` +
      `*Quantity:* ${quantity}\n` +
      `*Project Specs:* ${project_details.slice(0, 1000) || 'N/A'}`;

    revalidatePath('/admin');
    return {
      success: true as const,
      rfq: { id: String(data.id), company_name: String(data.company_name) },
      whatsappUrl: `https://wa.me/${RFQ_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
    };
  } catch (err) {
    console.error('Error in submitRfq:', err);
    return { success: false as const, error: GENERIC_ERROR };
  }
}
