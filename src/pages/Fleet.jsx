import React from 'react';
import { Truck, Wifi, Battery, MapPin } from 'lucide-react';
import Topbar from '../components/Topbar';
import { Card, CardHeader, StatusPill, Grid, MetricCard } from '../components/UI';
import { VEHICLES } from '../data/highways';

function BatteryBar({ pct }) {
  const color = pct > 60 ? 'var(--green)' : pct > 30 ? 'var(--amber)' : 'var(--red)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 50, height: 6, background: 'var(--bg-3)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 3, transition: 'width 0.5s' }} />
      </div>
      <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color }}>{pct}%</span>
    </div>
  );
}

export default function Fleet() {
  const scanning = VEHICLES.filter(v => v.status === 'scanning');
  const idle = VEHICLES.filter(v => v.status === 'idle');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar title="Fleet Status" subtitle="VMAU vehicle-mounted acquisition units" />
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        <Grid cols={4} gap={14}>
          <MetricCard label="Total VMAUs" value={VEHICLES.length} sub="deployed across network" />
          <MetricCard label="Currently scanning" value={scanning.length} color="var(--accent)" sub="Active data collection" />
          <MetricCard label="Idle / standby" value={idle.length} color="var(--text-3)" sub="Ready for deployment" />
          <MetricCard label="Missions complete" value={VEHICLES.filter(v=>v.status==='complete').length} color="var(--green)" sub="today" />
        </Grid>

        {/* Active vehicles */}
        {scanning.length > 0 && (
          <Card accent>
            <CardHeader title="Active scan missions" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {scanning.map(v => (
                <div key={v.id} style={{ background: 'var(--bg-2)', borderRadius: 10, padding: 16, border: '1px solid rgba(0,212,255,0.2)', position: 'relative', overflow: 'hidden' }}>
                  <div className="scan-beam" />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Truck size={18} style={{ color: 'var(--accent)' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-1)' }}>{v.id}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                        <span className="nh-badge" style={{ marginRight: 6 }}>{v.highway}</span>
                        <span>{v.location}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--accent)' }}>{v.speed}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>km/h</div>
                    </div>
                    <div><BatteryBar pct={v.battery} /></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div className="live-dot" />
                      <span style={{ fontSize: 11, color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>LIVE · {v.lastSync}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* All vehicles table */}
        <Card>
          <CardHeader title="All VMAU units" />
          <table className="data-table">
            <thead>
              <tr><th>Unit ID</th><th>Assigned highway</th><th>Status</th><th>Location</th><th>Speed</th><th>Battery</th><th>Last sync</th></tr>
            </thead>
            <tbody>
              {VEHICLES.map(v => (
                <tr key={v.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: v.status === 'scanning' ? 'var(--accent)' : 'var(--text-1)' }}>{v.id}</td>
                  <td><span className="nh-badge">{v.highway}</span></td>
                  <td><StatusPill status={v.status} /></td>
                  <td style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <MapPin size={11} style={{ color: 'var(--text-3)' }} /> {v.location}
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{v.speed > 0 ? `${v.speed} km/h` : '—'}</td>
                  <td><BatteryBar pct={v.battery} /></td>
                  <td style={{ fontSize: 11, color: 'var(--text-3)' }}>{v.lastSync}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Sensor spec */}
        <Card>
          <CardHeader title="VMAU sensor configuration" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            {[
              { title: 'Stereo IR/RGB camera', spec: '4K · 120fps · NIR + visible', note: 'CEN EN 1436 geometry' },
              { title: 'Active NIR illumination', spec: '30m measurement geometry', note: 'IRC 35 / ASTM E1710 compliant' },
              { title: 'GPS/IMU module', spec: 'GNSS/IMU · ±2cm accuracy', note: 'GIS export: CSV, KML, SHP' },
              { title: 'Gimbal camera (overhead)', spec: '3-axis stabilized · 4K', note: 'Gantry sign capture' },
              { title: 'Environmental sensors', spec: 'Temp · humidity · precipitation', note: 'Wet/fog condition tagging' },
              { title: 'Edge compute unit', spec: 'NVIDIA Jetson Orin class', note: 'Real-time AI inference @ 30fps' },
            ].map(s => (
              <div key={s.title} style={{ background: 'var(--bg-2)', borderRadius: 8, padding: 14, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-1)', marginBottom: 5 }}>{s.title}</div>
                <div style={{ fontSize: 11, color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginBottom: 3 }}>{s.spec}</div>
                <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{s.note}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
