import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import NetworkMap from './pages/NetworkMap';
import HighwayDetail from './pages/HighwayDetail';
import Alerts from './pages/Alerts';
import WorkOrders from './pages/WorkOrders';
import Fleet from './pages/Fleet';
import ScanLog from './pages/ScanLog';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <div className="main-area">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/network" element={<NetworkMap />} />
            <Route path="/highway/:id" element={<HighwayDetail />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/workorders" element={<WorkOrders />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/scans" element={<ScanLog />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
