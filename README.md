# DRISHTI
### Dynamic Retroreflectivity Intelligence System for Highway Traffic Infrastructure

> Submission for the **6th NHAI Innovation Hackathon** · Team **AgniBytes** · JECRC Jaipur · April 2026

---

## What is DRISHTI?

DRISHTI is a three-layer platform for automated retroreflectivity measurement and management across India's national highway network.

**The problem:** NHAI's 50,000+ km highway network has tens of millions of retroreflective elements — pavement markings, road studs, traffic signs, and delineators. Current measurement is done with handheld retroreflectometers, which is slow, dangerous on high-speed roads, and misses wet/foggy conditions entirely.

**DRISHTI's solution:**

| Layer | What it does |
|---|---|
| **Vehicle-Mounted Acquisition Unit (VMAU)** | Multi-sensor rig on patrol vehicles captures retroreflectivity data at highway speeds — day, night, dry, wet, foggy |
| **AI/ML Inference Engine** | YOLOv8 detection + gradient boosting regression converts sensor data to RL/RA values benchmarked against IRC 35/67/79 |
| **Management Dashboard** | GIS-mapped network view, real-time alerts, auto-generated work orders, predictive maintenance scheduling |

---

## Live Demo

**[→ drishti-nhai.vercel.app](https://drishti-nhai.vercel.app)**

---

## Pages

| Route | Description |
|---|---|
| `/` | Overview dashboard — metrics, compliance charts, RL trend, alert feed |
| `/network` | India highway map — click any corridor for detail |
| `/highway/:id` | Per-highway drill-down with dry/wet condition toggle |
| `/alerts` | Filterable alerts table with IRC threshold breach data |
| `/workorders` | Auto-generated work orders + AI predictive schedule |
| `/fleet` | VMAU vehicle status — live scanning, battery, location |
| `/scans` | Survey mission log and daily coverage analytics |
| `/settings` | IRC reference thresholds and system info |

Highways covered: **NH-48, NH-44, NH-19, NH-27, NH-8, NH-58**

---

## Tech Stack

- **React 18** + React Router v6
- **Recharts** — all data visualizations
- **Lucide React** — icons
- **Custom CSS** — dark industrial design system, no Tailwind runtime needed
- **Vercel** — deployment

---

## Run Locally

```bash
git clone https://github.com/YOUR_USERNAME/drishti-nhai
cd drishti-nhai
npm install
npm start
# → http://localhost:3000
```

## Deploy to Vercel

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "DRISHTI v1.0.0"
git remote add origin https://github.com/YOUR_USERNAME/drishti-nhai
git push -u origin main

# 2. Go to vercel.com → New Project → Import repo → Deploy
# Vercel auto-detects Create React App. No config needed beyond vercel.json.
```

---

## Evaluation Criteria Coverage

| Criterion | How DRISHTI addresses it |
|---|---|
| **Innovation (30)** | Multi-element single-pass capture (signs + markings + studs + delineators simultaneously); predictive degradation model; patrol vehicle deployment model — no dedicated survey fleet needed |
| **Feasibility (30)** | All hardware commercially available; costs estimated; phased deployment plan; AI accuracy benchmarked against published research (R² 0.92–0.97) |
| **Scalability (20)** | Deployed on existing patrol vehicles — marginal cost per km drops as fleet grows; open GIS data formats; REST API for NHAI system integration |
| **Presentation (20)** | Full working prototype dashboard; complete concept note document; IRC/ASTM standard references throughout |

---

## Solution Modes (per NHAI problem statement)

- ✅ **Mode i** — Vehicle-mounted equipment for rapid measurement
- ✅ **Mode ii** — AI/ML determination from camera data
- ✅ **Mode iii** — Combined system (i + ii integrated in real-time pipeline)
- ✅ **Day/Night/Dry/Wet/Foggy** — all weather conditions handled

---

## Team

**AgniBytes** · JECRC Jaipur, Rajasthan

Built for the **6th NHAI Innovation Hackathon** — Prize pool ₹3.5L  
Problem: Retroreflectivity measurement of road signs and pavement markings  
Submission deadline: April 23, 2026

---

*DRISHTI turns the routine act of highway patrolling into continuous safety intelligence.*
