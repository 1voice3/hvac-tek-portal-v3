'use server';
import { revalidatePath } from 'next/cache';
import { requireUser } from '@/lib/auth';

export async function saveBanner(formData: FormData) {
const { supabase, profile } = await requireUser();
if (profile.role !== 'admin') throw new Error('Admins only');

let url = String(formData.get('banner_url') || '').trim();
const height = parseInt(String(formData.get('banner_height') || ''), 10);
const file = formData.get('file') as File | null;

if (file && file.size > 0) {
const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
const path = `banner-${Date.now()}.${ext}`;
const { error } = await supabase.storage
.from('portal-images')
.upload(path, file, { contentType: file.type });
if (error) throw new Error(error.message);
url = supabase.storage.from('portal-images').getPublicUrl(path).data.publicUrl;
}

const update: { banner_url: string | null; banner_height?: number } = {
banner_url: url || null,
};
if (height > 0) update.banner_height = height;

const { error } = await supabase.from('portal_settings').update(update).eq('id', 1);
if (error) throw new Error(error.message);

revalidatePath('/dashboard');
revalidatePath('/admin/appearance');
}
