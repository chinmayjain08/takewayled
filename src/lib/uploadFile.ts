import { createUploadUrl } from '@/app/actions/product-actions';
import { supabase } from '@/lib/supabaseClient';

export const MAX_IMAGE_MB = 10;
export const MAX_PDF_MB = 50;

/** Sends a file straight from the browser to storage and returns its public address. */
export async function uploadFile(kind: 'image' | 'spec' | 'catalog', file: File, title: string): Promise<string> {
  const maxMb = kind === 'image' ? MAX_IMAGE_MB : MAX_PDF_MB;
  if (file.size > maxMb * 1024 * 1024) {
    throw new Error(`"${file.name}" is ${(file.size / 1024 / 1024).toFixed(1)} MB. The limit is ${maxMb} MB, so please compress it first.`);
  }
  const res = await createUploadUrl({ kind, title, type: file.type });
  if (!res.success) throw new Error(res.error);
  const { error } = await supabase.storage
    .from(res.bucket)
    .uploadToSignedUrl(res.path, res.token, file, { contentType: file.type });
  if (error) throw new Error(`Upload failed: ${error.message}`);
  return res.publicUrl;
}
