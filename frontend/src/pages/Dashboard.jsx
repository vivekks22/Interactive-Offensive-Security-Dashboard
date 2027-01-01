import { useEffect, useState } from "react";
import { getScanResults, runScan } from "../services/scanApi";

import StatCard from "../components/dashboard-v2/StatCard";
import NetworkTopology from "../components/dashboard-v2/NetworkTopology";
import AttackTimeline from "../components/dashboard-v2/AttackTimeline";
import HostTable from "../components/dashboard-v2/HostTable";
import RecentActivity from "../components/dashboard-v2/RecentActivity";
import SeverityChart from "../components/dashboard-v2/SeverityChart";
import ScanModal from "../components/dashboard-v2/ScanModal";

import {
  FaServer,
  FaNetworkWired,
  FaBug,
  FaSkullCrossbones,
  FaShieldAlt,
} from "react-icons/fa";

export default function Dashboard() {
  const [scan, setScan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);

  // -----------------------
  // Load Latest Scan
  // -----------------------

  async function loadScan() {
    try {
      const data = await getScanResults();

      if (data.success === false) {
        setScan(null);
      } else {
        setScan(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  // -----------------------
  // Run New Scan
  // -----------------------

  async function handleRunScan(target, scanType) {
    try {
      setScanning(true);

      const result = await runScan(target, scanType);

      if (result.success) {
        setShowScanModal(false);

        await loadScan();
      } else {
        alert(result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Scan Failed");
    } finally {
      setScanning(false);
    }
  }

  // -----------------------
  // Auto Refresh
  // -----------------------

  useEffect(() => {
    loadScan();

    const interval = setInterval(loadScan, 10000);

    return () => clearInterval(interval);
  }, []);

  // -----------------------
  // Loading
  // -----------------------

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl text-white">
        Loading Scan Data...
      </div>
    );
  }

  // -----------------------
  // Error
  // -----------------------

  if (!scan) {
    return (
      <div className="flex h-screen items-center justify-center text-xl text-red-400">
        No Scan Data Found.
      </div>
    );
  }

  // -----------------------
  // UI
  // -----------------------

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold text-white">
            Security Overview
          </h1>

          <p className="mt-2 text-slate-400">
            Interactive Offensive Security Dashboard for real-time
            reconnaissance, vulnerability assessment and reporting.
          </p>

        </div>

        <button
          onClick={() => setShowScanModal(true)}
          className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-900 transition hover:bg-cyan-400"
        >
          🚀 Run Scan
        </button>

      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">

        <StatCard
          title="Active Hosts"
          value={scan.summary.active_hosts}
          icon={<FaServer />}
          color="cyan"
        />

        <StatCard
          title="Open Ports"
          value={scan.summary.open_ports}
          icon={<FaNetworkWired />}
          color="green"
        />

        <StatCard
          title="Critical Services"
          value={scan.summary.critical_services}
          icon={<FaBug />}
          color="red"
        />

        <StatCard
          title="Successful Exploits"
          value="0"
          icon={<FaSkullCrossbones />}
          color="orange"
        />

        <StatCard
          title="Risk Score"
          value={`${scan.summary.risk_score}%`}
          icon={<FaShieldAlt />}
          color="purple"
        />

      </div>

      {/* Top Section */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        <div className="xl:col-span-2">

          <NetworkTopology
            host={scan.hosts?.[0]}
          />

        </div>

        <AttackTimeline
          host={scan.hosts?.[0]}
        />

      </div>

      {/* Assets */}

      <HostTable
        hosts={scan.hosts}
      />

      {/* Bottom */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        <RecentActivity
          host={scan.hosts?.[0]}
        />

        <SeverityChart
          summary={scan.summary}
        />

      </div>

      {/* Scan Modal */}

      <ScanModal
        isOpen={showScanModal}
        onClose={() => setShowScanModal(false)}
        onScan={handleRunScan}
        loading={scanning}
      />

    </div>
  );
}