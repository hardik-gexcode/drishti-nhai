import React, { useState } from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import Topbar from '../components/Topbar';
import { Card, CardHeader, StatusPill, Grid, MetricCard } from '../components/UI';
import { WORK_ORDERS, PREDICTIONS } from '../data/highways';

export default function WorkOrders() {
  const [filter, setFilter] = useState('all');

  const filtered = WORK_ORDERS.filter(w => filter === 'all' || w.status === filter || w.priority === filter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar title="Work Orders" subtitle="Auto-generated maintenance actions from DRISHTI alerts" />
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        <Grid cols={4} gap={14}>
          <MetricCard label="Total work orders" value={WORK_ORDERS.length} sub="this cycle" />
          <MetricCard label="P1 — critical" value={WORK_ORDERS.filter(w=>w.priority==='P1').length} color="var(--red)" sub="Immediate dispatch required" />
          <MetricCard label="Open" value={WORK_ORDERS.filter(w=>w.status==='open').length} color="var(--amber)" sub="Awaiting assignment" />
          <MetricCard label="Assigned" value={WORK_ORDERS.filter(w=>w.status==='assigned').length} color="var(--green)" sub="Field team dispatched" />
        </Grid>

        {/* Filter buttons */}
        <div style={{ display: 'flex', gap: 8 }}>
          {['all','open','assigned','P1'].map(f => (
            <button key={f} className={`btn ${filter === f ? 'btn-accent' : ''}`} style={{ fontSize: 12, padding: '6px 14px' }} onClick={() => setFilter(f)}>
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>

        <Card>
          <table className="data-table">
            <thead>
              <tr><th>Work order</th><th>Alert ref</th><th>Highway</th><th>Section</th><th>Action required</th><th>Priority</th><th>GPS ref</th><th>Created</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.map(w => (
                <tr key={w.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>{w.id}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)' }}>{w.alert}</td>
                  <td><span className="nh-badge">{w.highway}</span></td>
                  <td className="bright">{w.section}</td>
                  <td style={{ color: 'var(--text-2)', maxWidth: 240 }}>{w.action}</td>
                  <td><span className={`pill ${w.priority === 'P1' ? 'pill-red' : 'pill-amber'}`}>{w.priority}</span></td>
                  <td style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>{w.gps}</td>
                  <td style={{ fontSize: 11, color: 'var(--text-3)' }}>{w.created}</td>
                  <td><StatusPill status={w.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Predictive maintenance schedule */}
        <Card>
          <CardHeader title="Predictive maintenance schedule — AI degradation model" action={
            <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>Random Forest model · R² 0.95</span>
          } />
          <table className="data-table">
            <thead>
              <tr><th>Highway</th><th>Section</th><th>Element</th><th>Current RL</th><th>Est. days to breach</th><th>Recommended action</th><th>Priority</th></tr>
            </thead>
            <tbody>
              {PREDICTIONS.map(p => (
                <tr key={p.section + p.element}>
                  <td><span className="nh-badge">{p.highway}</span></td>
                  <td className="bright">{p.section}</td>
                  <td style={{ color: 'var(--text-2)' }}>{p.element}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: p.rl < 100 ? 'var(--red)' : p.rl < 130 ? 'var(--amber)' : 'var(--green)' }}>{p.rl}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>
                    {p.daysLeft === 0 ? <span style={{ color: 'var(--red)', fontWeight: 700 }}>BREACHED</span> : `${p.daysLeft} days`}
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text-3)' }}>
                    {p.daysLeft === 0 ? 'Emergency restriping required' :
                     p.daysLeft < 30 ? 'Schedule immediate restripe' :
                     p.daysLeft < 100 ? 'Plan maintenance in next cycle' : 'Continue monitoring'}
                  </td>
                  <td>
                    <StatusPill
                      status={p.daysLeft === 0 ? 'critical' : p.daysLeft < 30 ? 'warning' : 'good'}
                      label={p.daysLeft === 0 ? 'P1' : p.daysLeft < 30 ? 'P2' : 'P3'}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
