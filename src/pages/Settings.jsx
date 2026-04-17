import React from 'react';
import Topbar from '../components/Topbar';
import { Card, CardHeader, Grid, MetricCard } from '../components/UI';

export default function Settings() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar title="Settings & System Info" subtitle="DRISHTI configuration and about" />
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        <Grid cols={3} gap={14}>
          <MetricCard label="System version" value="v1.0.0" sub="AgniBytes · NHAI 6th Hackathon" />
          <MetricCard label="Model accuracy (R²)" value="0.95" sub="Random Forest degradation model" color="var(--green)" />
          <MetricCard label="Survey speed capability" value="≤100 km/h" sub="All-weather operation" color="var(--accent)" />
        </Grid>

        <Card>
          <CardHeader title="IRC standard thresholds (read-only)" />
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                {['Element','Standard','Dry min','Wet min','Unit','Sheeting class'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 10, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { el: 'Pavement markings (white)', std: 'IRC 35', dry: 100, wet: 35, unit: 'mcd/m²/lux (RL)', cls: 'N/A' },
                { el: 'Pavement markings (yellow)', std: 'IRC 35', dry: 80, wet: 25, unit: 'mcd/m²/lux (RL)', cls: 'N/A' },
                { el: 'Traffic signs — Class A', std: 'IRC 67 / ASTM D4956', dry: 70, wet: '—', unit: 'cd/lux/m² (RA)', cls: 'Type I / II (Engineering)' },
                { el: 'Traffic signs — Class C (gantry)', std: 'IRC 67', dry: 250, wet: '—', unit: 'cd/lux/m² (RA)', cls: 'Type XI (Prismatic)' },
                { el: 'Road studs (RPM)', std: 'IRC 35', dry: 'Per class', wet: 'Per class', unit: 'mcd/m²/lux', cls: 'Per IRC stud class' },
                { el: 'Delineators', std: 'IRC 79', dry: 100, wet: '—', unit: 'mcd/m²/lux', cls: 'Type XI (IRC 67)' },
                { el: 'Flexible Median Markers', std: 'IRC 79', dry: 100, wet: '—', unit: 'mcd/m²/lux', cls: 'Type XI fluorescent yellow' },
              ].map(r => (
                <tr key={r.el} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '10px 12px', color: 'var(--text-1)', fontWeight: 500 }}>{r.el}</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)' }}>{r.std}</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--amber)' }}>{r.dry}</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--blue)' }}>{r.wet}</td>
                  <td style={{ padding: '10px 12px', fontSize: 11, color: 'var(--text-3)' }}>{r.unit}</td>
                  <td style={{ padding: '10px 12px', fontSize: 11, color: 'var(--text-3)' }}>{r.cls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <CardHeader title="About DRISHTI" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.8 }}>
            <div>
              <div style={{ fontWeight: 600, color: 'var(--text-1)', marginBottom: 8 }}>System overview</div>
              <p>DRISHTI (Dynamic Retroreflectivity Intelligence System for Highway Traffic Infrastructure) is a three-layer system combining vehicle-mounted multi-sensor acquisition, AI/ML retroreflectivity inference, and centralized asset management.</p>
              <br />
              <p>Developed for the 6th NHAI Innovation Hackathon by Team AgniBytes, JECRC Jaipur.</p>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: 'var(--text-1)', marginBottom: 8 }}>Technical stack</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
                {[
                  ['Sensor', 'Stereo IR/RGB · Active NIR · GPS/IMU'],
                  ['AI model', 'YOLOv8 segmentation + Gradient Boost (RL regression)'],
                  ['Accuracy', 'R² 0.92–0.97 vs handheld ground truth'],
                  ['Speed', 'Up to 100 km/h survey speed'],
                  ['Standards', 'IRC 35, IRC 67, IRC 79, CEN EN 1436, ASTM E1710'],
                  ['Output', 'CSV, KML, SHP, GeoJSON · REST API'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', gap: 12 }}>
                    <span style={{ width: 90, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', flexShrink: 0 }}>{k}</span>
                    <span style={{ color: 'var(--text-2)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
