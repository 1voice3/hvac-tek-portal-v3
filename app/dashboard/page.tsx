import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import DashboardApps from './DashboardApps';

export default async function Dashboard() {
 const { supabase, profile } = await requireUser();
 const { data: apps } = await supabase
 .from('apps')
 .select('id,name,description,category,launch_url,icon_emoji')
 .eq('published', true)
 .order('sort_order');
 const { data: settings } = await supabase
 .from('portal_settings')
 .select('banner_url,banner_height,access_mode')
 .eq('id', 1)
 .single();
 const { data: grants } = await supabase
 .from('app_permissions')
 .select('app_id')
 .eq('user_id', profile.id);
 const visible =
 settings?.access_mode === 'all' || profile.role === 'admin'
 ? apps || []
 : (apps || []).filter((a) => (grants || []).some((g) => g.app_id === a.id));

 return (
 <main className="shell">
 <header className="topbar">
 <Link href="/" className="brand">HVAC Tek Portal</Link>
 <nav>
 <span>{profile.display_name || profile.email}</span>
 {profile.role === 'admin' && <Link href="/admin">Admin</Link>}
 <form
 action={async () => {
 'use server';
 const { supabaseServer } = await import('@/lib/supabase');
 const s = await supabaseServer();
 await s.auth.signOut();
 const { redirect } = await import('next/navigation');
 redirect('/');
 }}
 >
 <button className="text-button">Sign out</button>
 </form>
 </nav>
 </header>
 <section
 className="banner"
 style={{
 backgroundImage: settings?.banner_url
 ? `linear-gradient(90deg,rgba(7,20,33,.82),rgba(7,20,33,.2)),url(${settings.banner_url})`
 : undefined,
 minHeight: settings?.banner_height || 230,
 }}
 >
 <div>
 <div className="eyebrow">CREATED &amp; MANAGED BY PIENTA</div>
 <h1>
 Welcome to your workspace
 {profile.display_name ? `, ${profile.display_name.split(' ')[0]}` : ''}
 </h1>
 <p>Tools and technical resources for HVAC professionals.</p>
 </div>
 </section>
 <div className="section-head">
 <div>
 <h2>Application library</h2>
 <p>Launch a tool or explore a technical resource.</p>
 </div>
 <span className="count">{visible.length} PUBLISHED</span>
 </div>
 <DashboardApps apps={visible} />
 </main>
 );
}
