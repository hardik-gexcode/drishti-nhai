import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map, Bell, ClipboardList, Truck, Activity, Settings, ChevronRight } from 'lucide-react';
import { HIGHWAYS } from '../data/highways';

const NAV = [
  { icon: LayoutDashboard, label: 'Overview', path: '/' },
  { icon: Map, label: 'Network map', path: '/network' },
  { icon: Bell, label: 'Alerts', path: '/alerts', badge: 4 },
  { icon: ClipboardList, label: 'Work orders', path: '/workorders' },
  { icon: Truck, label: 'Fleet status', path: '/fleet' },
  { icon: Activity, label: 'Scan log', path: '/scans' },
];

const statusColor = { good: 'var(--green)', amber: 'var(--amber)', critical: 'var(--red)' };

export default function Sidebar() {
  const nav = useNavigate();
  const loc = useLocation();

  return (
    <div className="sidebar">
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, letterSpacing: 1, color: 'var(--text-1)' }}>
          DRISH<span style={{ color: 'var(--accent)' }}>TI</span>
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 3, fontFamily: 'var(--font-mono)', letterSpacing: 0.5 }}>
          NHAI RETROREFLECTIVITY INTEL
        </div>
      </div>

      {/* Nav */}
      <div style={{ padding: '12px 0' }}>
        <div className="nav-section">Platform</div>
        {NAV.map(({ icon: Icon, label, path, badge }) => (
          <div
            key={path}
            className={`nav-item ${loc.pathname === path ? 'active' : ''}`}
            onClick={() => nav(path)}
          >
            <Icon size={15} />
            <span style={{ flex: 1 }}>{label}</span>
            {badge && (
              <span style={{
                background: 'var(--red-dim)', color: 'var(--red)',
                fontSize: 10, fontWeight: 700, padding: '1px 6px',
                borderRadius: 10, fontFamily: 'var(--font-mono)'
              }}>{badge}</span>
            )}
          </div>
        ))}
      </div>

      <div className="divider" style={{ margin: '4px 0' }} />

      {/* Corridors */}
      <div style={{ padding: '4px 0', flex: 1 }}>
        <div className="nav-section">Corridors</div>
        {HIGHWAYS.map(hw => (
          <div
            key={hw.id}
            className={`nav-item ${loc.pathname === `/highway/${hw.id}` ? 'active' : ''}`}
            onClick={() => nav(`/highway/${hw.id}`)}
            style={{ fontSize: 12 }}
          >
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: statusColor[hw.status], flexShrink: 0 }} />
            <span style={{ flex: 1 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'var(--accent)' }}>{hw.id}</span>
              <span style={{ color: 'var(--text-3)', marginLeft: 6, fontSize: 11 }}>{hw.length}km</span>
            </span>
            <ChevronRight size={11} style={{ opacity: 0.4 }} />
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div style={{ padding: '12px 0', borderTop: '1px solid var(--border)' }}>
        <div className="nav-item" onClick={() => nav('/settings')}>
          <Settings size={15} />
          <span>Settings</span>
        </div>
        <div style={{ padding: '8px 22px', fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
          v1.0.0 · AgniBytes · NHAI 6th Hackathon
        </div>
      </div>
    </div>
  );
}
