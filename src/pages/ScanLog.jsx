import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Topbar from '../components/Topbar';
import { Card, CardHeader, StatusPill, Grid, MetricCard } from '../components/UI';
import { SCANS, DAILY_SCANS } from '../data/highways';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-2)', border: '1px solid var(--border-bright)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ color: 'var(--text-2)', marginBottom: 4, fontFamily: 'var(--font-mono)' }}>{label}</div>
      <div style={{ color: 'var(--accent)', fontWeight: 700 }}>{payload[0].value} km</div>
    </div>
  );
};

export default function ScanLog() {
  const [hwFilter, setHwFilter] = useState('All');
  const highways = ['All', ...new Set(SCANS.map(s => s.highway))];

  const filtered = SCANS.filter(s => hwFilter === 'All' || s.highway === hwFilter);
  const totalKm = SCANS.filter(s => s.status === 'complete').reduce((a, s) => a + s.km, 0);
  const totalElements = SCANS.filter(s => s.elements).reduce((a, s) => a + s.elements, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar title="Scan Log" subtitle="Survey mission history and coverage analytics" />
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        <Grid cols={4} gap={14}>
          <MetricCard label="Total km surveyed" value={totalKm.toLocaleString()} sub="all missions · all time" />
          <MetricCard label="Elements scanned" value={totalElements.toLocaleString()} sub="this batch" color="var(--accent)" />
          <MetricCard label="Missions complete" value={SCANS.filter(s=>s.status==='complete').length} color="var(--green)" />
          <MetricCard label="Alerts generated" value={SCANS.reduce((a,s) => a + (s.alerts || 0), 0)} color="var(--amber)" sub="from scan data" />
        </Grid>

        {/* Daily chart */}
        <Card>
          <CardHeader title="Daily survey coverage — last 14 days" />
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={DAILY_SCANS} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: 'var(--text-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} />
              <YAxis tick={{ fill: 'var(--text-3)', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="km" fill="rgba(0,212,255,0.5)" radius={[3,3,0,0]} name="km surveyed" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Filter */}
        <div style={{ display: 'flex', gap: 8 }}>
          {highways.map(h => (
            <button key={h} className={`btn ${hwFilter === h ? 'btn-accent' : ''}`} style={{ fontSize: 11, padding: '5px 12px' }} onClick={() => setHwFilter(h)}>
              {h}
            </button>
          ))}
        </div>

        {/* Scans table */}
        <Card>
          <table className="data-table">
            <thead>
              <tr><th>Scan ID</th><th>Vehicle</th><th>Highway</th><th>Section</th><th>Distance</th><th>Elements</th><th>Condition</th><th>Duration</th><th>Alerts</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)' }}>{s.id}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: s.status === 'scanning' ? 'var(--accent)' : 'var(--text-1)' }}>{s.vehicle}</td>
                  <td><span className="nh-badge">{s.highway}</span></td>
                  <td className="bright">{s.section}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{s.km} km</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{s.elements ? s.elements.toLocaleString() : <span style={{ color: 'var(--text-3)' }}>—</span>}</td>
                  <td><span className="pill pill-blue" style={{ fontSize: 10 }}>{s.condition}</span></td>
                  <td style={{ fontSize: 12, color: 'var(--text-2)' }}>{s.duration}</td>
                  <td>
                    {s.alerts === null ? <span style={{ color: 'var(--text-3)' }}>—</span> :
                     s.alerts === 0 ? <span style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>0</span> :
                     <span style={{ color: 'var(--red)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{s.alerts}</span>}
                  </td>
                  <td><StatusPill status={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
