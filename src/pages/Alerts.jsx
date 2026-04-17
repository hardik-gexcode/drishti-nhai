import React, { useState } from 'react';
import { AlertTriangle, Filter } from 'lucide-react';
import Topbar from '../components/Topbar';
import { Card, CardHeader, StatusPill, Grid, MetricCard } from '../components/UI';
import { ALERTS } from '../data/highways';

const SEVERITY_OPTS = ['All', 'critical', 'warning'];
const TYPE_OPTS = ['All types', 'pavement', 'sign', 'stud', 'delineator'];
const HW_OPTS = ['All highways', 'NH-48', 'NH-44', 'NH-19', 'NH-27', 'NH-8', 'NH-58'];

export default function Alerts() {
  const [sev, setSev] = useState('All');
  const [type, setType] = useState('All types');
  const [hw, setHw] = useState('All highways');

  const filtered = ALERTS.filter(a =>
    (sev === 'All' || a.severity === sev) &&
    (type === 'All types' || a.type === type) &&
    (hw === 'All highways' || a.highway === hw)
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar title="Alerts" subtitle="Real-time retroreflectivity non-compliance notifications" />
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        <Grid cols={4} gap={14}>
          <MetricCard label="Total active alerts" value={ALERTS.length} sub="across all corridors" />
          <MetricCard label="Critical" value={ALERTS.filter(a=>a.severity==='critical').length} color="var(--red)" sub="Immediate action required" />
          <MetricCard label="Warnings" value={ALERTS.filter(a=>a.severity==='warning').length} color="var(--amber)" sub="Monitor / schedule maintenance" />
          <MetricCard label="Work orders raised" value={ALERTS.filter(a=>a.wo).length} color="var(--accent)" sub="Auto-generated" />
        </Grid>

        {/* Filters */}
        <Card style={{ padding: '14px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Filter size={14} style={{ color: 'var(--text-3)' }} />
            <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>FILTER:</span>
            <select value={sev} onChange={e => setSev(e.target.value)}>
              {SEVERITY_OPTS.map(o => <option key={o}>{o}</option>)}
            </select>
            <select value={type} onChange={e => setType(e.target.value)}>
              {TYPE_OPTS.map(o => <option key={o}>{o}</option>)}
            </select>
            <select value={hw} onChange={e => setHw(e.target.value)}>
              {HW_OPTS.map(o => <option key={o}>{o}</option>)}
            </select>
            <span style={{ fontSize: 12, color: 'var(--text-3)', marginLeft: 'auto', fontFamily: 'var(--font-mono)' }}>
              Showing {filtered.length} of {ALERTS.length}
            </span>
          </div>
        </Card>

        {/* Alerts table */}
        <Card>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th><th>Highway</th><th>Chainage</th><th>Element</th>
                <th>Measured RL/RA</th><th>IRC min</th><th>Condition</th>
                <th>GPS ref</th><th>Severity</th><th>Work order</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)' }}>{a.id}</td>
                  <td><span className="nh-badge">{a.highway}</span></td>
                  <td className="bright">{a.chainage}</td>
                  <td style={{ color: 'var(--text-2)' }}>{a.element}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--red)' }}>{a.rl ?? 'MISSING'}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-3)' }}>{a.ircMin ?? '—'}</td>
                  <td><span className="pill pill-blue" style={{ fontSize: 10 }}>{a.condition}</span></td>
                  <td style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>{a.gps}</td>
                  <td><StatusPill status={a.severity} /></td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: a.wo ? 'var(--accent)' : 'var(--text-3)' }}>
                    {a.wo || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>
              No alerts match the current filters.
            </div>
          )}
        </Card>

        {/* IRC threshold quick reference */}
        <Card style={{ padding: '14px 18px' }}>
          <div style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.8 }}>IRC threshold reference</div>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', fontSize: 12, color: 'var(--text-2)' }}>
            <span><span style={{ color: 'var(--amber)', fontWeight: 700 }}>Pavement markings (dry):</span> min 100 mcd/m²/lux (IRC 35)</span>
            <span><span style={{ color: 'var(--amber)', fontWeight: 700 }}>Pavement markings (wet):</span> min 35 mcd/m²/lux (IRC 35)</span>
            <span><span style={{ color: 'var(--amber)', fontWeight: 700 }}>Traffic signs (RA):</span> min 70 cd/lux/m² (IRC 67)</span>
            <span><span style={{ color: 'var(--amber)', fontWeight: 700 }}>Delineators:</span> min 100 mcd/m²/lux (IRC 79)</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
