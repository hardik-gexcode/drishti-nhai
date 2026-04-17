// ─── HIGHWAYS ────────────────────────────────────────────────────────────────
export const HIGHWAYS = [
  {
    id: 'NH-48', name: 'NH-48', fullName: 'Delhi – Mumbai Expressway',
    length: 1428, status: 'critical', compliance: 55,
    sections: [
      { id: 's1', name: 'Delhi – Gurgaon',     km: '0–30',     compliance: 91, rl_avg: 138, wet_rl: 72, status: 'good' },
      { id: 's2', name: 'Gurgaon – Jaipur',    km: '30–244',   compliance: 74, rl_avg: 109, wet_rl: 44, status: 'amber' },
      { id: 's3', name: 'Jaipur – Ajmer',      km: '244–370',  compliance: 62, rl_avg: 96,  wet_rl: 32, status: 'amber' },
      { id: 's4', name: 'Ajmer – Udaipur',     km: '370–490',  compliance: 43, rl_avg: 51,  wet_rl: 18, status: 'critical' },
      { id: 's5', name: 'Udaipur – Surat',     km: '490–740',  compliance: 38, rl_avg: 44,  wet_rl: 15, status: 'critical' },
      { id: 's6', name: 'Surat – Vadodara',    km: '740–900',  compliance: 85, rl_avg: 127, wet_rl: 61, status: 'good' },
      { id: 's7', name: 'Vadodara – Mumbai',   km: '900–1428', compliance: 88, rl_avg: 134, wet_rl: 68, status: 'good' },
    ]
  },
  {
    id: 'NH-44', name: 'NH-44', fullName: 'Srinagar – Kanyakumari',
    length: 3745, status: 'amber', compliance: 78,
    sections: [
      { id: 's1', name: 'Srinagar – Jammu',    km: '0–294',    compliance: 81, rl_avg: 118, wet_rl: 55, status: 'good' },
      { id: 's2', name: 'Jammu – Delhi',       km: '294–574',  compliance: 88, rl_avg: 133, wet_rl: 70, status: 'good' },
      { id: 's3', name: 'Delhi – Agra',        km: '574–778',  compliance: 84, rl_avg: 124, wet_rl: 63, status: 'good' },
      { id: 's4', name: 'Agra – Gwalior',      km: '778–1000', compliance: 71, rl_avg: 102, wet_rl: 41, status: 'amber' },
      { id: 's5', name: 'Gwalior – Nagpur',    km: '1000–1560',compliance: 67, rl_avg: 94,  wet_rl: 37, status: 'amber' },
      { id: 's6', name: 'Nagpur – Hyderabad',  km: '1560–2060',compliance: 76, rl_avg: 112, wet_rl: 50, status: 'amber' },
      { id: 's7', name: 'Hyderabad – Bangalore',km:'2060–2640', compliance: 83, rl_avg: 121, wet_rl: 59, status: 'good' },
      { id: 's8', name: 'Bangalore – Kanyakumari',km:'2640–3745',compliance:79, rl_avg: 115, wet_rl: 52, status: 'amber' },
    ]
  },
  {
    id: 'NH-19', name: 'NH-19', fullName: 'Delhi – Kolkata (Golden Quad)',
    length: 1453, status: 'good', compliance: 89,
    sections: [
      { id: 's1', name: 'Delhi – Mathura',     km: '0–141',    compliance: 93, rl_avg: 148, wet_rl: 80, status: 'good' },
      { id: 's2', name: 'Mathura – Agra',      km: '141–200',  compliance: 91, rl_avg: 143, wet_rl: 77, status: 'good' },
      { id: 's3', name: 'Agra – Kanpur',       km: '200–440',  compliance: 88, rl_avg: 133, wet_rl: 67, status: 'good' },
      { id: 's4', name: 'Kanpur – Allahabad',  km: '440–640',  compliance: 85, rl_avg: 128, wet_rl: 63, status: 'good' },
      { id: 's5', name: 'Allahabad – Varanasi',km: '640–820',  compliance: 87, rl_avg: 131, wet_rl: 65, status: 'good' },
      { id: 's6', name: 'Varanasi – Kolkata',  km: '820–1453', compliance: 91, rl_avg: 142, wet_rl: 73, status: 'good' },
    ]
  },
  {
    id: 'NH-27', name: 'NH-27', fullName: 'East–West Corridor (Porbandar–Silchar)',
    length: 3507, status: 'good', compliance: 92,
    sections: [
      { id: 's1', name: 'Porbandar – Rajkot',  km: '0–200',    compliance: 94, rl_avg: 152, wet_rl: 84, status: 'good' },
      { id: 's2', name: 'Rajkot – Ahmedabad',  km: '200–360',  compliance: 96, rl_avg: 158, wet_rl: 88, status: 'good' },
      { id: 's3', name: 'Ahmedabad – Udaipur', km: '360–600',  compliance: 90, rl_avg: 139, wet_rl: 73, status: 'good' },
      { id: 's4', name: 'Udaipur – Indore',    km: '600–900',  compliance: 88, rl_avg: 134, wet_rl: 69, status: 'good' },
      { id: 's5', name: 'Indore – Jabalpur',   km: '900–1200', compliance: 91, rl_avg: 141, wet_rl: 74, status: 'good' },
      { id: 's6', name: 'Jabalpur – Raipur',   km: '1200–1600',compliance: 93, rl_avg: 148, wet_rl: 79, status: 'good' },
      { id: 's7', name: 'Raipur – Silchar',    km: '1600–3507',compliance: 89, rl_avg: 136, wet_rl: 70, status: 'good' },
    ]
  },
  {
    id: 'NH-8', name: 'NH-8', fullName: 'Mumbai – Pune Expressway',
    length: 94, status: 'amber', compliance: 71,
    sections: [
      { id: 's1', name: 'Mumbai – Khopoli',    km: '0–36',     compliance: 74, rl_avg: 107, wet_rl: 42, status: 'amber' },
      { id: 's2', name: 'Khopoli – Khandala',  km: '36–56',    compliance: 66, rl_avg: 92,  wet_rl: 31, status: 'amber' },
      { id: 's3', name: 'Khandala – Pune',     km: '56–94',    compliance: 73, rl_avg: 105, wet_rl: 40, status: 'amber' },
    ]
  },
  {
    id: 'NH-58', name: 'NH-58', fullName: 'Delhi – Badrinath',
    length: 540, status: 'good', compliance: 84,
    sections: [
      { id: 's1', name: 'Delhi – Ghaziabad',   km: '0–23',     compliance: 91, rl_avg: 143, wet_rl: 74, status: 'good' },
      { id: 's2', name: 'Ghaziabad – Meerut',  km: '23–65',    compliance: 88, rl_avg: 135, wet_rl: 68, status: 'good' },
      { id: 's3', name: 'Meerut – Haridwar',   km: '65–240',   compliance: 82, rl_avg: 120, wet_rl: 58, status: 'good' },
      { id: 's4', name: 'Haridwar – Badrinath',km: '240–540',  compliance: 77, rl_avg: 112, wet_rl: 47, status: 'amber' },
    ]
  },
];

// ─── ALERTS ──────────────────────────────────────────────────────────────────
export const ALERTS = [
  { id: 'A-1047', highway: 'NH-48', chainage: 'km 234–257', element: 'White lane markings', rl: 31, ircMin: 100, type: 'pavement', severity: 'critical', condition: 'Dry', wo: 'WO-2847', gps: '26.21°N, 74.82°E', date: '2026-04-17' },
  { id: 'A-1048', highway: 'NH-48', chainage: 'km 178–184 (gantry)', element: 'Sign sheeting (RA)', rl: 48, ircMin: 70, type: 'sign', severity: 'critical', condition: 'Night', wo: 'WO-2848', gps: '26.91°N, 75.61°E', date: '2026-04-17' },
  { id: 'A-1049', highway: 'NH-48', chainage: 'km 191–203', element: 'Edge lines (wet)', rl: 18, ircMin: 35, type: 'pavement', severity: 'critical', condition: 'Wet', wo: 'WO-2849', gps: '26.71°N, 75.21°E', date: '2026-04-17' },
  { id: 'A-1050', highway: 'NH-48', chainage: 'km 112–118', element: 'Road studs (RPM)', rl: null, ircMin: null, type: 'stud', severity: 'critical', condition: 'Night', wo: 'WO-2850', gps: '27.12°N, 76.14°E', date: '2026-04-16' },
  { id: 'A-1051', highway: 'NH-44', chainage: 'km 812', element: 'Sign sheeting (RA)', rl: 81, ircMin: 70, type: 'sign', severity: 'warning', condition: 'Dry', wo: null, gps: '24.58°N, 77.12°E', date: '2026-04-16' },
  { id: 'A-1052', highway: 'NH-48', chainage: 'km 88–99', element: 'Delineators', rl: 92, ircMin: 100, type: 'delineator', severity: 'warning', condition: 'Night', wo: null, gps: '27.24°N, 76.51°E', date: '2026-04-16' },
  { id: 'A-1053', highway: 'NH-8', chainage: 'km 44–51', element: 'White lane markings', rl: 103, ircMin: 100, type: 'pavement', severity: 'warning', condition: 'Night', wo: null, gps: '18.76°N, 73.54°E', date: '2026-04-15' },
  { id: 'A-1054', highway: 'NH-44', chainage: 'km 1200–1215', element: 'Center line', rl: 88, ircMin: 100, type: 'pavement', severity: 'warning', condition: 'Foggy', wo: null, gps: '21.14°N, 79.22°E', date: '2026-04-15' },
  { id: 'A-1055', highway: 'NH-58', chainage: 'km 310–340', element: 'Edge lines', rl: 76, ircMin: 100, type: 'pavement', severity: 'warning', condition: 'Wet', wo: null, gps: '30.14°N, 78.82°E', date: '2026-04-14' },
];

// ─── SCAN RUNS ────────────────────────────────────────────────────────────────
export const SCANS = [
  { id: 'SCN-8841', vehicle: 'VMAU-04', highway: 'NH-48', section: 'Ajmer–Udaipur', km: 82, elements: 14210, condition: 'Day / Dry', duration: '48 min', status: 'complete', alerts: 4 },
  { id: 'SCN-8842', vehicle: 'VMAU-07', highway: 'NH-48', section: 'Gurgaon–Jaipur', km: 214, elements: 38440, condition: 'Night / Dry', duration: '2h 11min', status: 'complete', alerts: 2 },
  { id: 'SCN-8843', vehicle: 'VMAU-02', highway: 'NH-44', section: 'km 790–870', km: 80, elements: 12880, condition: 'Day / Dry', duration: '47 min', status: 'complete', alerts: 1 },
  { id: 'SCN-8844', vehicle: 'VMAU-09', highway: 'NH-19', section: 'Delhi–Mathura', km: 141, elements: 25380, condition: 'Night / Wet', duration: '1h 34min', status: 'complete', alerts: 0 },
  { id: 'SCN-8845', vehicle: 'VMAU-01', highway: 'NH-48', section: 'Udaipur–Surat', km: 190, elements: null, condition: 'Day / Foggy', duration: 'In progress', status: 'scanning', alerts: null },
  { id: 'SCN-8840', vehicle: 'VMAU-06', highway: 'NH-27', section: 'Indore–Jabalpur', km: 300, elements: 54000, condition: 'Night / Dry', duration: '3h 22min', status: 'complete', alerts: 0 },
  { id: 'SCN-8839', vehicle: 'VMAU-03', highway: 'NH-8', section: 'Full corridor', km: 94, elements: 16920, condition: 'Day / Dry', duration: '1h 6min', status: 'complete', alerts: 3 },
  { id: 'SCN-8838', vehicle: 'VMAU-05', highway: 'NH-58', section: 'Haridwar–Badrinath', km: 300, elements: 54000, condition: 'Night / Wet', duration: '3h 30min', status: 'complete', alerts: 1 },
];

// ─── TREND DATA (12 months RL history) ───────────────────────────────────────
export const TREND_NH48 = [
  { month: 'May', rl: 142, wet: 68, irc: 100, irc_wet: 35 },
  { month: 'Jun', rl: 136, wet: 64, irc: 100, irc_wet: 35 },
  { month: 'Jul', rl: 128, wet: 58, irc: 100, irc_wet: 35 },
  { month: 'Aug', rl: 119, wet: 52, irc: 100, irc_wet: 35 },
  { month: 'Sep', rl: 112, wet: 47, irc: 100, irc_wet: 35 },
  { month: 'Oct', rl: 104, wet: 42, irc: 100, irc_wet: 35 },
  { month: 'Nov', rl: 97,  wet: 38, irc: 100, irc_wet: 35 },
  { month: 'Dec', rl: 82,  wet: 30, irc: 100, irc_wet: 35 },
  { month: 'Jan', rl: 68,  wet: 23, irc: 100, irc_wet: 35 },
  { month: 'Feb', rl: 53,  wet: 18, irc: 100, irc_wet: 35 },
  { month: 'Mar', rl: 41,  wet: 14, irc: 100, irc_wet: 35 },
  { month: 'Apr', rl: 31,  wet: 10, irc: 100, irc_wet: 35 },
];

export const DAILY_SCANS = [
  { day: 'Apr 3', km: 610 }, { day: 'Apr 4', km: 840 }, { day: 'Apr 5', km: 720 },
  { day: 'Apr 6', km: 680 }, { day: 'Apr 7', km: 590 }, { day: 'Apr 8', km: 810 },
  { day: 'Apr 9', km: 760 }, { day: 'Apr 10', km: 530 }, { day: 'Apr 11', km: 640 },
  { day: 'Apr 12', km: 790 }, { day: 'Apr 13', km: 710 }, { day: 'Apr 14', km: 480 },
  { day: 'Apr 15', km: 820 }, { day: 'Apr 16', km: 380 },
];

// ─── PREDICTIONS ─────────────────────────────────────────────────────────────
export const PREDICTIONS = [
  { highway: 'NH-48', section: 'Ajmer–Udaipur', element: 'White lane lines', rl: 31, daysLeft: 0, status: 'breached' },
  { highway: 'NH-48', section: 'Jaipur–Ajmer', element: 'Edge markings', rl: 78, daysLeft: 23, status: 'imminent' },
  { highway: 'NH-48', section: 'Gurgaon–Jaipur', element: 'Center line', rl: 94, daysLeft: 61, status: 'soon' },
  { highway: 'NH-44', section: 'km 812 zone', element: 'Sign sheeting', rl: 81, daysLeft: 88, status: 'watch' },
  { highway: 'NH-8', section: 'Khopoli–Khandala', element: 'Lane markings', rl: 92, daysLeft: 104, status: 'watch' },
  { highway: 'NH-19', section: 'Delhi–Gurgaon', element: 'Delineators', rl: 156, daysLeft: 220, status: 'ok' },
];

// ─── WORK ORDERS ─────────────────────────────────────────────────────────────
export const WORK_ORDERS = [
  { id: 'WO-2847', alert: 'A-1047', highway: 'NH-48', section: 'km 234–257', action: 'Restripe thermoplastic marking (23.4 km)', priority: 'P1', gps: '26.21°N, 74.82°E', created: 'Apr 17, 09:12', status: 'open' },
  { id: 'WO-2848', alert: 'A-1048', highway: 'NH-48', section: 'km 178–184 (gantry)', action: 'Replace sign sheeting — 14 panels', priority: 'P1', gps: '26.91°N, 75.61°E', created: 'Apr 17, 09:14', status: 'open' },
  { id: 'WO-2849', alert: 'A-1049', highway: 'NH-48', section: 'km 191–203', action: 'Restripe with wet-rated glass bead compound', priority: 'P1', gps: '26.71°N, 75.21°E', created: 'Apr 17, 09:16', status: 'open' },
  { id: 'WO-2850', alert: 'A-1050', highway: 'NH-48', section: 'km 112–118', action: 'RPM replacement — 412 studs', priority: 'P1', gps: '27.12°N, 76.14°E', created: 'Apr 17, 09:18', status: 'assigned' },
];

// ─── VEHICLES ─────────────────────────────────────────────────────────────────
export const VEHICLES = [
  { id: 'VMAU-01', highway: 'NH-48', status: 'scanning', battery: 78, speed: 82, location: 'km 620', lastSync: '2 min ago' },
  { id: 'VMAU-02', highway: 'NH-44', status: 'idle',     battery: 94, speed: 0,  location: 'Depot B', lastSync: '1 hr ago' },
  { id: 'VMAU-03', highway: 'NH-8',  status: 'complete', battery: 62, speed: 0,  location: 'Pune base', lastSync: '3 hr ago' },
  { id: 'VMAU-04', highway: 'NH-48', status: 'complete', battery: 55, speed: 0,  location: 'Ajmer depot', lastSync: '4 hr ago' },
  { id: 'VMAU-05', highway: 'NH-58', status: 'complete', battery: 88, speed: 0,  location: 'Haridwar', lastSync: '5 hr ago' },
  { id: 'VMAU-06', highway: 'NH-27', status: 'idle',     battery: 100,speed: 0,  location: 'Jabalpur depot', lastSync: '2 hr ago' },
  { id: 'VMAU-07', highway: 'NH-48', status: 'complete', battery: 71, speed: 0,  location: 'Jaipur depot', lastSync: '6 hr ago' },
  { id: 'VMAU-09', highway: 'NH-19', status: 'complete', battery: 83, speed: 0,  location: 'Delhi depot', lastSync: '7 hr ago' },
];
