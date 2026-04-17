import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Topbar from '../components/Topbar';
import { Card, CardHeader, ComplianceBar, StatusPill, NHBadge, Grid, MetricCard } from '../components/UI';
import { HIGHWAYS } from '../data/highways';

const statusColor = { good: 'var(--green)', amber: 'var(--amber)', critical: 'var(--red)' };

// SVG India highway network (stylized, representative)
function NetworkSVG({ selected, onSelect }) {
  const highways = {
    'NH-48': { path: 'M200,60 L180,100 L160,145 L170,195 L185,240 L200,280', label: 'NH-48', lx: 145, ly: 180, status: 'critical' },
    'NH-44': { path: 'M340,30 L335,80 L330,130 L325,185 L320,240 L315,290 L310,340', label: 'NH-44', lx: 318, ly: 200, status: 'amber' },
    'NH-19': { path: 'M200,60 L255,65 L340,75 L420,80 L500,85 L580,95', label: 'NH-19', lx: 420, ly: 68, status: 'good' },
    'NH-27': { path: 'M100,160 L185,165 L340,168 L470,165 L580,160 L660,162', label: 'NH-27', lx: 400, ly: 148, status: 'good' },
    'NH-8':  { path: 'M200,280 L225,265 L242,255', label: 'NH-8', lx: 215, ly: 295, status: 'amber' },
    'NH-58': { path: 'M200,60 L215,40 L228,20 L235,5', label: 'NH-58', lx: 238, ly: 40, status: 'good' },
  };

  const cities = [
    { name: 'Delhi', x: 200, y: 60 },
    { name: 'Mumbai', x: 200, y: 280 },
    { name: 'Kolkata', x: 580, y: 95 },
    { name: 'Chennai', x: 310, y: 340 },
    { name: 'Jaipur', x: 176, y: 155 },
    { name: 'Hyderabad', x: 330, y: 265 },
    { name: 'Nagpur', x: 360, y: 180 },
    { name: 'Pune', x: 210, y: 260 },
  ];

  return (
    <svg viewBox="0 0 700 370" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      {/* Grid */}
      {[0,1,2,3,4,5,6].map(i => (
        <line key={`h${i}`} x1="0" y1={i*60} x2="700" y2={i*60} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      ))}
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
        <line key={`v${i}`} x1={i*60} y1="0" x2={i*60} y2="370" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      ))}

      {/* Roads */}
      {Object.entries(highways).map(([id, hw]) => {
        const isSel = selected === id;
        const color = hw.status === 'critical' ? '#ef4444' : hw.status === 'amber' ? '#f59e0b' : '#22c55e';
        return (
          <g key={id} style={{ cursor: 'pointer' }} onClick={() => onSelect(id)}>
            <path d={hw.path} stroke={color} strokeWidth={isSel ? 6 : 4} fill="none"
              strokeLinecap="round" strokeLinejoin="round"
              opacity={selected && !isSel ? 0.3 : 0.85} />
            {isSel && <path d={hw.path} stroke={color} strokeWidth={12} fill="none"
              strokeLinecap="round" strokeLinejoin="round" opacity={0.15} />}
            <text x={hw.lx} y={hw.ly} fontSize="10" fill={color} fontFamily="Space Mono" fontWeight="700"
              opacity={selected && !isSel ? 0.4 : 1}>{hw.label}</text>
          </g>
        );
      })}

      {/* Critical zone */}
      <ellipse cx={167} cy={192} rx={22} ry={30} fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1.5" />
      <text x={193} y={188} fontSize="8" fill="#ef4444" fontFamily="Space Mono" fontWeight="700">CRITICAL</text>
      <text x={193} y={199} fontSize="8" fill="#ef4444" fontFamily="Space Mono">Ajmer–Udaipur</text>

      {/* City dots */}
      {cities.map(c => (
        <g key={c.name}>
          <circle cx={c.x} cy={c.y} r={5} fill="#185FA5" stroke="rgba(0,212,255,0.4)" strokeWidth={1.5} />
          <text x={c.x + 8} y={c.y + 4} fontSize="9" fill="#8b95b0" fontFamily="DM Sans">{c.name}</text>
        </g>
      ))}
    </svg>
  );
}

export default function NetworkMap() {
  const [selected, setSelected] = useState(null);
  const nav = useNavigate();
  const hw = selected ? HIGHWAYS.find(h => h.id === selected) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar title="Network Map" subtitle="All corridors · Live retroreflectivity status" />
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        <Grid cols={4} gap={14}>
          <MetricCard label="Total corridors monitored" value="6" sub="50,000+ km" />
          <MetricCard label="Critical corridors" value="1" color="var(--red)" sub="NH-48" />
          <MetricCard label="Amber corridors" value="2" color="var(--amber)" sub="NH-44, NH-8" />
          <MetricCard label="Compliant corridors" value="3" color="var(--green)" sub="NH-19, 27, 58" />
        </Grid>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16 }}>
          {/* Map */}
          <Card style={{ minHeight: 380 }}>
            <CardHeader title="India national highway network" action={
              selected ? <button className="btn" style={{ fontSize: 11, padding: '5px 10px' }} onClick={() => setSelected(null)}>Clear selection</button> : null
            } />
            <div style={{ height: 320, background: 'var(--bg-2)', borderRadius: 8, overflow: 'hidden', position: 'relative' }}>
              <NetworkSVG selected={selected} onSelect={id => setSelected(selected === id ? null : id)} />
              <div style={{ position: 'absolute', bottom: 10, left: 10, fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                Click any corridor to inspect
              </div>
            </div>
          </Card>

          {/* Detail panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {hw ? (
              <Card accent>
                <CardHeader
                  title={hw.id}
                  action={
                    <button className="btn btn-accent" style={{ fontSize: 11, padding: '5px 10px' }} onClick={() => nav(`/highway/${hw.id}`)}>
                      Full detail <ArrowRight size={11} />
                    </button>
                  }
                />
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 14 }}>{hw.fullName}</div>
                <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>LENGTH</div>
                    <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--accent)' }}>{hw.length} km</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>COMPLIANCE</div>
                    <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-display)', color: hw.compliance >= 80 ? 'var(--green)' : hw.compliance >= 60 ? 'var(--amber)' : 'var(--red)' }}>{hw.compliance}%</div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {hw.sections.map(s => (
                    <div key={s.id}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 11, color: 'var(--text-2)' }}>{s.name}</span>
                        <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 700, color: s.compliance >= 80 ? 'var(--green)' : s.compliance >= 60 ? 'var(--amber)' : 'var(--red)' }}>{s.compliance}%</span>
                      </div>
                      <ComplianceBar pct={s.compliance} height={5} />
                    </div>
                  ))}
                </div>
              </Card>
            ) : (
              <Card>
                <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--text-3)', fontSize: 13 }}>
                  Select a corridor on the map to inspect
                </div>
              </Card>
            )}

            {/* Legend */}
            <Card style={{ padding: 14 }}>
              <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 10, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: 0.8 }}>Status legend</div>
              {[{ color: 'var(--green)', label: 'Compliant (≥80%)' }, { color: 'var(--amber)', label: 'Amber (60–79%)' }, { color: 'var(--red)', label: 'Critical (<60%)' }].map(l => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 24, height: 3, background: l.color, borderRadius: 2 }} />
                  <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{l.label}</span>
                </div>
              ))}
            </Card>
          </div>
        </div>

        {/* All corridors table */}
        <Card>
          <CardHeader title="All corridors — compliance overview" />
          <table className="data-table">
            <thead>
              <tr><th>Corridor</th><th>Route</th><th>Length</th><th>Compliance</th><th>Progress</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {HIGHWAYS.map(hw => (
                <tr key={hw.id} style={{ cursor: 'pointer' }} onClick={() => nav(`/highway/${hw.id}`)}>
                  <td><span className="nh-badge">{hw.id}</span></td>
                  <td className="bright">{hw.fullName}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{hw.length.toLocaleString()} km</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: hw.compliance >= 80 ? 'var(--green)' : hw.compliance >= 60 ? 'var(--amber)' : 'var(--red)' }}>{hw.compliance}%</td>
                  <td style={{ width: 160 }}><ComplianceBar pct={hw.compliance} /></td>
                  <td><StatusPill status={hw.status} /></td>
                  <td><ArrowRight size={13} style={{ color: 'var(--text-3)' }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
