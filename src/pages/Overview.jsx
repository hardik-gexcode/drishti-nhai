import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend
} from 'recharts';
import { ArrowRight, AlertTriangle, TrendingDown, Zap } from 'lucide-react';
import Topbar from '../components/Topbar';
import { MetricCard, Grid, Card, CardHeader, ComplianceBar, StatusPill, NHBadge } from '../components/UI';
import { HIGHWAYS, ALERTS, TREND_NH48, DAILY_SCANS, PREDICTIONS } from '../data/highways';

const COLORS = { pavement: '#3b82f6', stud: '#ef4444', sign: '#f59e0b', delineator: '#6b7280' };
const PIE_DATA = [
  { name: 'Pavement markings', value: 54, color: '#3b82f6' },
  { name: 'Road studs', value: 23, color: '#ef4444' },
  { name: 'Traffic signs', value: 14, color: '#f59e0b' },
  { name: 'Delineators', value: 9, color: '#6b7280' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-2)', border: '1px solid var(--border-bright)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ color: 'var(--text-2)', marginBottom: 6, fontFamily: 'var(--font-mono)' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, display: 'flex', gap: 8, alignItems: 'center' }}>
          <span>{p.name}:</span>
          <span style={{ fontWeight: 700 }}>{p.value} {p.name.includes('RL') || p.name.includes('IRC') ? 'mcd/m²/lux' : ''}</span>
        </div>
      ))}
    </div>
  );
};

const FILTER_OPTIONS = ['All conditions', 'Dry', 'Wet', 'Night', 'Foggy'];
const SECTION_DATA = {
  'All conditions': [91,74,62,43,38,85,88],
  'Dry': [95,82,71,56,49,90,93],
  'Wet': [78,55,41,21,18,74,81],
  'Night': [88,69,58,35,31,83,87],
  'Foggy': [82,61,50,28,24,79,85],
};
const SECTION_NAMES = ['Delhi–Gurgaon','Gurgaon–Jaipur','Jaipur–Ajmer','Ajmer–Udaipur','Udaipur–Surat','Surat–Vadodara','Vadodara–Mumbai'];

export default function Overview() {
  const nav = useNavigate();
  const [condition, setCondition] = useState('All conditions');
  const criticalAlerts = ALERTS.filter(a => a.severity === 'critical');

  const sectionData = SECTION_NAMES.map((name, i) => ({
    name: name.split('–')[0],
    compliance: SECTION_DATA[condition][i],
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar title="DRISHTI Overview" subtitle="NH-48 · Delhi–Mumbai · All corridors active" />
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Metrics */}
        <Grid cols={4} gap={14}>
          <MetricCard label="Elements scanned today" value="1,42,817" sub="across 6 corridors" />
          <MetricCard label="Non-compliant (IRC)" value="3,241" sub="2.3% of total" color="var(--red)" />
          <MetricCard label="Approaching threshold" value="8,104" sub="within 90 days" color="var(--amber)" />
          <MetricCard label="Compliant elements" value="1,31,472" sub="92.1% of total" color="var(--green)" />
        </Grid>

        {/* Row 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

          {/* Section compliance with filter */}
          <Card>
            <CardHeader
              title="NH-48 section compliance"
              action={
                <select value={condition} onChange={e => setCondition(e.target.value)} style={{ fontSize: 12 }}>
                  {FILTER_OPTIONS.map(o => <option key={o}>{o}</option>)}
                </select>
              }
            />
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={sectionData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} />
                <YAxis tick={{ fill: 'var(--text-3)', fontSize: 10 }} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={100} stroke="var(--red)" strokeDasharray="4 3" strokeWidth={1} />
                <Bar dataKey="compliance" radius={[4,4,0,0]}>
                  {sectionData.map((d, i) => (
                    <Cell key={i} fill={d.compliance >= 80 ? '#22c55e' : d.compliance >= 60 ? '#f59e0b' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Failure breakdown */}
          <Card>
            <CardHeader title="Failures by element type" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={0}>
                    {PIE_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: 'var(--bg-2)', border: '1px solid var(--border-bright)', borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {PIE_DATA.map((d) => (
                  <div key={d.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'var(--text-2)' }}>
                        <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color, display: 'inline-block' }} />
                        {d.name}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: d.color, fontFamily: 'var(--font-mono)' }}>{d.value}%</span>
                    </div>
                    <ComplianceBar pct={d.value * 1.5} height={4} />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Row 3 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

          {/* Active alerts */}
          <Card>
            <CardHeader
              title="Active critical alerts"
              action={<button className="btn" style={{ fontSize: 11, padding: '5px 10px' }} onClick={() => nav('/alerts')}>View all <ArrowRight size={12} /></button>}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {criticalAlerts.slice(0, 4).map((a, i) => (
                <div key={a.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--red-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <AlertTriangle size={13} style={{ color: 'var(--red)' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{a.highway} · {a.chainage}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                      {a.element} · RL {a.rl ?? '—'} vs IRC min {a.ircMin ?? '—'} · {a.condition}
                    </div>
                  </div>
                  {a.wo && <span style={{ fontSize: 10, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{a.wo}</span>}
                </div>
              ))}
            </div>
          </Card>

          {/* Predicted breaches */}
          <Card>
            <CardHeader
              title="Predicted threshold breaches"
              action={<span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>AI degradation model</span>}
            />
            <table className="data-table">
              <thead>
                <tr><th>Section</th><th>RL now</th><th>Est. breach</th></tr>
              </thead>
              <tbody>
                {PREDICTIONS.map(p => (
                  <tr key={p.section + p.element}>
                    <td>
                      <div className="bright" style={{ color: 'var(--text-1)' }}>{p.section}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{p.element}</div>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: p.rl < 100 ? 'var(--red)' : p.rl < 130 ? 'var(--amber)' : 'var(--green)' }}>{p.rl}</td>
                    <td>
                      <StatusPill
                        status={p.status}
                        label={p.status === 'breached' ? 'Now' : p.status === 'ok' ? `${p.daysLeft}+ days` : `${p.daysLeft} days`}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        {/* RL Trend chart */}
        <Card>
          <CardHeader
            title="RL degradation trend — Ajmer–Udaipur pavement markings (12 months)"
            action={
              <div style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 11, color: 'var(--text-3)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 16, height: 2, background: '#3b82f6', display: 'inline-block' }} /> Dry RL</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 16, height: 2, background: '#00d4ff', display: 'inline-block', borderBottom: '1px dashed' }} /> Wet RL</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 16, height: 2, background: '#ef4444', display: 'inline-block' }} /> IRC minimum</span>
              </div>
            }
          />
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={TREND_NH48} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} />
              <YAxis tick={{ fill: 'var(--text-3)', fontSize: 10 }} domain={[0, 180]} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={100} stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1.5} label={{ value: 'IRC min 100', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }} />
              <ReferenceLine y={35} stroke="rgba(239,68,68,0.5)" strokeDasharray="4 3" strokeWidth={1} label={{ value: 'Wet min 35', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }} />
              <Line type="monotone" dataKey="rl" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3, fill: '#3b82f6' }} name="Dry RL" />
              <Line type="monotone" dataKey="wet" stroke="#00d4ff" strokeWidth={1.5} strokeDasharray="4 3" dot={{ r: 2, fill: '#00d4ff' }} name="Wet RL" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Daily scan volume */}
        <Card>
          <CardHeader title="Daily survey coverage — last 14 days (km)" />
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={DAILY_SCANS} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: 'var(--text-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} />
              <YAxis tick={{ fill: 'var(--text-3)', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="km" fill="rgba(0,212,255,0.5)" radius={[3,3,0,0]} name="km surveyed" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

      </div>
    </div>
  );
}
