import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { addApp, deleteApp } from '../actions';
import AppLibrary from '../../AppLibrary';

export default async function Apps() {
const { supabase } = await requireAdmin();
const { data: apps } = await supabase.from('apps').select('*');
return (
<main className="shell">
<header className="topbar">
<Link href="/admin" className="brand">← Admin dashboard</Link>
<span>Application library</span>
</header>
<h1>Application library</h1>
<section className="panel wide">
<h2>Add a hosted application</h2>
<p>For this first version, add the HTTPS URL where an app is already hosted. GitHub repository scanning/import is planned next.</p>
<form action={addApp}>
<label>Application name<input name="name" required /></label>
<label>Launch URL<input name="launch_url" type="url" placeholder="https://your-app.example.com" required /></label>
<label>Category<input name="category" defaultValue="HVAC Tools" /></label>
<label>Description<textarea name="description" rows={3} /></label>
<button className="button primary">Publish application</button>
</form>
</section>
<h2>Published applications</h2>
<AppLibrary apps={apps || []} deleteAction={deleteApp} />
</main>
);
}
