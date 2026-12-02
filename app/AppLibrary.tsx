'use client';
import { useMemo, useState } from 'react';

type AppItem = {
 id: string | number;
 name: string | null;
 category: string | null;
 description: string | null;
 launch_url: string;
};

export default function AppLibrary({
 apps,
 deleteAction,
}: {
 apps: AppItem[];
 deleteAction?: (formData: FormData) => void | Promise<void>;
}) {
 const [query, setQuery] = useState('');

 const visible = useMemo(() => {
 const q = query.trim().toLowerCase();
 return [...apps]
 .sort((a, b) =>
 (a.name || '').localeCompare(b.name || '', undefined, {
 numeric: true,
 sensitivity: 'base',
 })
 )
 .filter((a) =>
 !q ||
 `${a.name || ''} ${a.category || ''} ${a.description || ''}`
 .toLowerCase()
 .includes(q)
 );
 }, [apps, query]);

 return (
 <>
 <input
 type="search"
 placeholder="Search applications..."
 value={query}
 onChange={(e) => setQuery(e.target.value)}
 aria-label="Search applications"
 style={{ width: '100%', maxWidth: 420, marginBottom: 16 }}
 />
 {visible.length === 0 && <p>No applications found.</p>}
 <div className="app-grid">
 {visible.map((a) => (
 <div className="app-card" key={a.id}>
 <div className="eyebrow">{a.category}</div>
 <h3>{a.name}</h3>
 <p>{a.description}</p>
 <a href={a.launch_url} target="_blank" rel="noreferrer">Open ↗</a>
 {deleteAction && (
 <form
 action={deleteAction}
 onSubmit={(e) => {
 if (!confirm(`Delete "${a.name}"? This cannot be undone.`)) {
 e.preventDefault();
 }
 }}
 style={{ marginTop: 12 }}
 >
 <input type="hidden" name="id" value={String(a.id)} />
 <button type="submit" className="button">Delete</button>
 </form>
 )}
 </div>
 ))}
 </div>
 </>
 );
}



M
