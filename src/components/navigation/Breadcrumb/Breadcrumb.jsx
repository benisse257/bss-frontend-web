export function Breadcrumb({ items }) { return <p className="muted" style={{ marginBottom: '.5rem' }}>{items.join(' / ')}</p>; }
