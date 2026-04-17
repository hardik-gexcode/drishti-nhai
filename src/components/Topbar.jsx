import React, { useState, useEffect } from 'react';
import { Bell, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Topbar({ title, subtitle }) {
  const [time, setTime] = useState(new Date());
  const nav = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="topbar">
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-1)' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{subtitle}</div>}
      </div>

      {/* Live indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--green-dim)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 20, padding: '4px 10px' }}>
        <div className="live-dot" />
        <span style={{ fontSize: 11, color: 'var(--green)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>LIVE</span>
      </div>

      {/* Clock */}
      <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-3)', minWidth: 80, textAlign: 'right' }}>
        {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search size={13} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }} />
        <input type="search" placeholder="Search highways, alerts..." style={{ paddingLeft: 30, width: 220 }} />
      </div>

      {/* Alerts bell */}
      <div
        style={{ position: 'relative', cursor: 'pointer', padding: 6 }}
        onClick={() => nav('/alerts')}
      >
        <Bell size={17} style={{ color: 'var(--text-2)' }} />
        <span style={{
          position: 'absolute', top: 3, right: 3, width: 7, height: 7,
          background: 'var(--red)', borderRadius: '50%', border: '1.5px solid var(--bg-1)'
        }} />
      </div>
    </div>
  );
}
