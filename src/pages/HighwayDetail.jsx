import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { ArrowLeft, Cloud, Sun, Droplets, Eye } from 'lucide-react';
import Topbar from '../components/Topbar';
import { Card, CardHeader, ComplianceBar, StatusPill, Grid, MetricCard } from '../components/UI';
import { HIGHWAYS, ALERTS, TREND_NH48 } from '../data/highways';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-2)', border: '1px solid var(--border-bright)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ color: 'var(--text-2)', marginBottom: 6, fontFamily: 'var(--font-mono)' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, display: 'flex', gap: 8 }}>
          <span>{p.name}:</span><span style={{ fontWeight: 700 }}>{p.value} mcd/m²/lux</span>
        </div>
      ))}
    </div>
  );
};

const CONDITIONS = [
  { key: 'rl_avg', label: 'Dry', icon: Sun, field: 'rl_avg' },
  { key: 'wet_rl', label: 'Wet', icon: Droplets, field: 'wet_rl' },
];

export default function HighwayDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const hw = HIGHWAYS.find(h => h.id === id);
  const [condition, setCondition] = useState('rl_avg');

  if (!hw) return (
    <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>
      Highway not found. <button className="btn" onClick={() => nav('/network')}>Back to map</button>
    </div>
  );

  const hwAlerts = ALERTS.filter(a => a.highway === id);
  const avgRL = Math.round(hw.sections.reduce((s, x) => s + x[condition], 0) / hw.sections.length);
  const sectionChartData = hw.sections.map(s => ({ name: s.name.split('–')[0], rl: s[condition], irc: 100 }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar title={`${hw.id} — ${hw.fullName}`} subtitle={`${hw.length} km · ${hw.sections.length} sections monitored`} />
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Back */}
        <button className="btn" style={{ alignSelf: 'flex-start' }} onClick={() => nav('/network')}>
          <ArrowLeft size={13} /> Back to network
        </button>

        {/* Top metrics */}
        <Grid cols={4} gap={14}>
          <MetricCard label="Overall compliance" value={`${hw.compliance}%`} sub={`${hw.sections.filter(s => s.status === 'good').length}/${hw.sections.length} sections compliant`} color={hw.compliance >= 80 ? 'var(--green)' : hw.compliance >= 60 ? 'var(--amber)' : 'var(--red)'} />
          <MetricCard label="Avg RL (dry)" value={`${Math.round(hw.sections.reduce((s,x) => s+x.rl_avg,0)/hw.sections.length)}`} sub="mcd/m²/lux" />
          <MetricCard label="Avg RL (wet)" value={`${Math.round(hw.sections.reduce((s,x) => s+x.wet_rl,0)/hw.sections.length)}`} sub="IRC wet min: 35 mcd/m²/lux" />
          <MetricCard label="Active alerts" value={hwAlerts.length} sub={`${hwAlerts.filter(a=>a.severity==='critical').length} critical`} color={hwAlerts.length > 0 ? 'var(--red)' : 'var(--green)'} />
        </Grid>

        {/* Condition selector + chart */}
        <Card>
          <CardHeader
            title="RL by section"
            action={
              <div style={{ display: 'flex', gap: 8 }}>
                {CONDITIONS.map(c => {
                  const Icon = c.icon;
                  return (
                    <button key={c.key} className={`btn ${condition === c.key ? 'btn-accent' : ''}`}
                      style={{ fontSize: 11, padding: '5px 10px' }}
                      onClick={() => setCondition(c.key)}>
                      <Icon size={11} /> {c.label}
                    </button>
                  );
                })}
              </div>
            }
          />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sectionChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} />
              <YAxis tick={{ fill: 'var(--text-3)', fontSize: 10 }} domain={[0, 200]} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={condition === 'wet_rl' ? 35 : 100} stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1.5}
                label={{ value: condition === 'wet_rl' ? 'IRC wet min: 35' : 'IRC dry min: 100', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }} />
              <Bar dataKey="rl" radius={[4,4,0,0]} name={condition === 'wet_rl' ? 'Wet RL' : 'Dry RL'}>
                {sectionChartData.map((d, i) => {
                  const min = condition === 'wet_rl' ? 35 : 100;
                  return <Cell key={i} fill={d.rl >= min * 1.3 ? '#22c55e' : d.rl >= min ? '#f59e0b' : '#ef4444'} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Section table */}
        <Card>
          <CardHeader title="Section-by-section breakdown" />
          <table className="data-table">
            <thead>
              <tr><th>Section</th><th>Chainage</th><th>Dry RL (avg)</th><th>Wet RL (avg)</th><th>Compliance</th><th>Progress</th><th>Status</th></tr>
            </thead>
            <tbody>
              {hw.sections.map(s => (
                <tr key={s.id}>
                  <td className="bright">{s.name}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)' }}>{s.km}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: s.rl_avg >= 100 ? 'var(--green)' : s.rl_avg >= 80 ? 'var(--amber)' : 'var(--red)' }}>{s.rl_avg}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: s.wet_rl >= 35 ? 'var(--green)' : s.wet_rl >= 25 ? 'var(--amber)' : 'var(--red)' }}>{s.wet_rl}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{s.compliance}%</td>
                  <td style={{ width: 120 }}><ComplianceBar pct={s.compliance} /></td>
                  <td><StatusPill status={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* IRC reference */}
        <Card>
          <CardHeader title="IRC standard thresholds reference" />
          <table className="data-table">
            <thead>
              <tr><th>Element</th><th>Standard</th><th>Minimum (dry)</th><th>Minimum (wet)</th><th>Unit</th></tr>
            </thead>
            <tbody>
              {[
                { el: 'Pavement markings (white)', std: 'IRC 35 / CEN EN 1436', dry: 100, wet: 35, unit: 'mcd/m²/lux (RL)' },
                { el: 'Traffic sign sheeting (Class A)', std: 'IRC 67 / ASTM D4956', dry: 70, wet: '—', unit: 'cd/lux/m² (RA)' },
                { el: 'Road studs (RPM)', std: 'IRC 35', dry: 'Per class', wet: 'Per class', unit: 'mcd/m²/lux' },
                { el: 'Delineators', std: 'IRC 79', dry: 100, wet: '—', unit: 'mcd/m²/lux' },
              ].map(r => (
                <tr key={r.el}>
                  <td className="bright">{r.el}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{r.std}</td>
                  <td style={{ color: 'var(--amber)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{r.dry}</td>
                  <td style={{ color: 'var(--blue)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{r.wet}</td>
                  <td style={{ fontSize: 11, color: 'var(--text-3)' }}>{r.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Alerts for this highway */}
        {hwAlerts.length > 0 && (
          <Card>
            <CardHeader title={`Active alerts on ${hw.id}`} action={<span className="pill pill-red">{hwAlerts.filter(a=>a.severity==='critical').length} critical</span>} />
            <table className="data-table">
              <thead><tr><th>ID</th><th>Chainage</th><th>Element</th><th>RL</th><th>IRC min</th><th>Condition</th><th>Severity</th><th>Work order</th></tr></thead>
              <tbody>
                {hwAlerts.map(a => (
                  <tr key={a.id}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)' }}>{a.id}</td>
                    <td className="bright">{a.chainage}</td>
                    <td>{a.element}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--red)' }}>{a.rl ?? '—'}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-3)' }}>{a.ircMin ?? '—'}</td>
                    <td><span className="pill pill-blue" style={{ fontSize: 10 }}>{a.condition}</span></td>
                    <td><StatusPill status={a.severity} /></td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)' }}>{a.wo || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </div>
  );
}
