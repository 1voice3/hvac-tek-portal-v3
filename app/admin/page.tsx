import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { setAccessMode } from './actions';

export default async function Admin() {
const { supabase } = await requireAdmin();
const [{ count: members }, { count: pending }, { count: apps }, { data: settings }] = await Promise.all([
supabase.from('profiles').select('*', { count: 'exact', head: true }),
supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
supabase.from('apps').select('*', { count: 'exact', head: true }),
supabase.from('portal_settings').select('access_mode').eq('id', 1).single(),
]);

return (
<main className="shell">
<header className="topbar">
<Link href="/dashboard" className="brand">HVAC Tek Portal</Link>
<nav>
<Link href="/dashboard">Member view</Link>
</nav>
</header>
<div className="section-head">
<div>
<div className="eyebrow">PORTAL MANAGEMENT</div>
<h1>Administrator dashboard</h1>
<p>Manage access and the published application library.</p>
</div>
</div>
<div className="stats">
<div className="stat"><b>{members || 0}</b><span>Members</span></div>
<div className="stat"><b>{pending || 0}</b><span>Awaiting approval</span></div>
<div className="stat"><b>{apps || 0}</b><span>Applications</span></div>
</div>
<section className="panel wide">
<h2>Application access policy</h2>
<p>Choose whether every approved member sees all published applications or access is assigned individually.</p>
<form action={setAccessMode} className="mode-form">
<label>
<input type="radio" name="mode" value="all" defaultChecked={settings?.access_mode === 'all'} /> ALL APPLICATIONS
</label>
<label>
<input type="radio" name="mode" value="individual" defaultChecked={settings?.access_mode === 'individual'} /> INDIVIDUAL APP PERMISSIONS
</label>
<button className="button primary">Save policy</button>
</form>
</section>
<div className="admin-links">
<Link className="admin-tile" href="/admin/members">
<h3>Member management →</h3>
<p>Approve, suspend, ban, and reinstate accounts.</p>
</Link>
<Link className="admin-tile" href="/admin/apps">
<h3>Application library →</h3>
<p>Add and publish links to your hosted HVAC apps.</p>
</Link>
<Link className="admin-tile" href="/admin/appearance">
<h3>Appearance →</h3>
<p>Change the dashboard banner picture and height.</p>
</Link>
</div>
<p className="notice">
The initial build does not yet include GitHub repository importing, Excel activity exports, or individual permission editing. Those are the next implementation modules.
</p>
</main>
);
}
