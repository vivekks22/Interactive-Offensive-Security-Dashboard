import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";

import Dashboard from "./pages/Dashboard";
import Assets from "./pages/Assets";
import ScanResults from "./pages/ScanResults";
import Vulnerabilities from "./pages/Vulnerabilities";
import Timeline from "./pages/Timeline";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import ScanHistory from "./pages/ScanHistory";

export default function AppRoutes() {
  return (
    <Routes>

      <Route element={<Layout />}>

        <Route path="/" element={<Dashboard />} />

        <Route path="/assets" element={<Assets />} />

        <Route path="/scan-results" element={<ScanResults />} />

        <Route
          path="/vulnerabilities"
          element={<Vulnerabilities />}
        />

        <Route
          path="/timeline"
          element={<Timeline />}
        />

        <Route
          path="/scan-history"
          element={<ScanHistory />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

      </Route>

    </Routes>
  );
}