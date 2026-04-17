import React from 'react';

export function StatusPill({ status, label }) {
  const map = {
    critical: 'pill-red', breached: 'pill-red',
    warning: 'pill-amber', amber: 'pill-amber', imminent: 'pill-amber', soon: 'pill-amber',
    good: 'pill-green', complete: 'pill-green', ok: 'pill-green', watch: 'pill-green',
    scanning: 'pill-cyan', open: 'pill-amber', assigned: 'pill-blue',
  };
  const cls = map[status] || 'pill-blue';
  const text = label || status;
  return <span className={`pill ${cls}`}>{text}</span>;
}

export function RLValue({ value, min }) {
  if (value === null || value === undefined) return <span style={{ color: 'var(--text-3)' }}>—</span>;
  const pct = min ? value / min : 1;
  const color = pct < 0.6 ? 'var(--red)' : pct < 1 ? 'var(--amber)' : 'var(--green)';
  return <span style={{ color, fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13 }}>{value}</span>;
}

export function ComplianceBar({ pct, height = 6 }) {
  const color = pct >= 80 ? 'var(--green)' : pct >= 60 ? 'var(--amber)' : 'var(--red)';
  return (
    <div className="prog-track" style={{ height }}>
      <div className="prog-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export function NHBadge({ id }) {
  return <span className="nh-badge">{id}</span>;
}

export function SectionTitle({ children }) {
  return <div className="section-title">{children}</div>;
}

export function Grid({ cols = 4, gap = 14, children }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      gap
    }}>
      {children}
    </div>
  );
}

export function MetricCard({ label, value, sub, color }) {
  return (
    <div className="metric animate-count">
      <div className="metric-label">{label}</div>
      <div className="metric-value" style={color ? { color } : {}}>{value}</div>
      {sub && <div className="metric-sub">{sub}</div>}
    </div>
  );
}

export function Card({ children, style, accent }) {
  return (
    <div className={`card ${accent ? 'card-accent' : ''}`} style={style}>
      {children}
    </div>
  );
}

export function CardHeader({ title, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--text-1)' }}>{title}</div>
      {action}
    </div>
  );
}

export function EmptyState({ message }) {
  return (
    <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>
      {message}
    </div>
  );
}
