import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { saveBanner } from './actions';

export default async function Appearance() {
const { supabase, profile } = await requireUser();
if (profile.role !== 'admin') redirect('/dashboard');

const { data: settings } = await supabase
.from('portal_settings')
.select('banner_url,banner_height')
.eq('id', 1)
.single();

return (
<main className="shell">
<p><Link href="/admin">← Back to Admin</Link></p>
<h1>Appearance</h1>
<p>Change the dashboard banner picture.</p>

{settings?.banner_url && (
<img
src={settings.banner_url}
alt="Current banner"
style={{ maxWidth: 480, width: '100%', borderRadius: 8, marginBottom: 16 }}
/>
)}

<form action={saveBanner} style={{ display: 'grid', gap: 12, maxWidth: 480 }}>
<label>
Upload a new picture (under 1 MB)
<input type="file" name="file" accept="image/*" />
</label>
<label>
Or paste an image URL
<input type="url" name="banner_url" defaultValue={settings?.banner_url || ''} />
</label>
<label>
Banner height in pixels
<input type="number" name="banner_height" min={120} max={800} defaultValue={settings?.banner_height || 230} />
</label>
<button type="submit">Save banner</button>
</form>
</main>
);
}
