import { useEffect, useState } from "react";
import { getScanResults } from "../services/scanApi";

import ScanSummary from "../components/scan/ScanSummary";
import PortTable from "../components/tables/PortTable";
import VulnerabilityTable from "../components/tables/VulnerabilityTable";

export default function ScanResults() {
  const [scan, setScan] = useState(null);

  useEffect(() => {
    loadScan();
  }, []);

  const loadScan = async () => {
    try {
      const response = await getScanResults();

      if (response.success) {
        setScan(response);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!scan) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl">
        Loading Scan Results...
      </div>
    );
  }

  const host = scan.hosts[0];

  const vulnerabilities = [];

  host.ports.forEach((port) => {
    if (port.vulnerabilities) {
      port.vulnerabilities.forEach((vuln) => {
        vulnerabilities.push(vuln);
      });
    }
  });

  return (
    <div className="p-8 text-white">

      <h1 className="text-4xl font-bold mb-2">
        Latest Scan Results
      </h1>

      <p className="text-gray-400 mb-8">
        Detailed results of the latest penetration test.
      </p>

      <ScanSummary summary={scan.summary} />

      {/* Host Information */}

      <div className="mt-10 bg-slate-900 rounded-xl border border-slate-700 p-6">

        <h2 className="text-2xl font-bold mb-5">
          Host Information
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

          <div>
            <p className="text-gray-400">IP Address</p>
            <p>{host.ip}</p>
          </div>

          <div>
            <p className="text-gray-400">Hostname</p>
            <p>{host.hostname}</p>
          </div>

          <div>
            <p className="text-gray-400">Operating System</p>
            <p>{host.os}</p>
          </div>

          <div>
            <p className="text-gray-400">MAC Address</p>
            <p>{host.mac}</p>
          </div>

          <div>
            <p className="text-gray-400">Vendor</p>
            <p>{host.vendor}</p>
          </div>

        </div>

      </div>

      {/* Open Ports */}

      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-4">
          Open Ports
        </h2>

        <PortTable ports={host.ports} />

      </div>

      {/* Vulnerabilities */}

      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-4">
          Detected Vulnerabilities
        </h2>

        <VulnerabilityTable vulnerabilities={vulnerabilities} />

      </div>

    </div>
  );
}