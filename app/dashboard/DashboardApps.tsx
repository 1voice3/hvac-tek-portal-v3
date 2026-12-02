'use client';
import { useMemo, useState } from 'react';

type AppItem = {
id: string | number;
name: string | null;
description: string | null;
category: string | null;
launch_url: string;
icon_emoji: string | null;
};

export default function DashboardApps({ apps }: { apps: AppItem[] }) {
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
.filter(
(a) =>
!q ||
`${a.name || ''} ${a.category || ''} ${a.description || ''}`
.toLowerCase()
.includes(q)
);
}, [apps, query]);

if (apps.length === 0) {
return (
<div className="empty">
No applications have been published yet. Your administrator can add them from the Admin Dashboard.
</div>
);
}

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
{visible.length === 0 ? (
<div className="empty">No applications match your search.</div>
) : (
<div className="app-grid">
{visible.map((app) => (
<a className="app-card" key={app.id} href={app.launch_url} target="_blank" rel="noreferrer">
<div className="app-icon">{app.icon_emoji || '⚙️'}</div>
<div className="eyebrow">{app.category || 'HVAC RESOURCE'}</div>
<h3>{app.name}</h3>
<p>{app.description || 'Open application'}</p>
<span className="launch">Launch resource ↗</span>
</a>
))}
</div>
)}
</>
);
}
