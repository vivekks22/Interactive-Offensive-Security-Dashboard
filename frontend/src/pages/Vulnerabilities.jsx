import { useEffect, useState } from "react";
import { getVulnerabilities } from "../services/scanApi";

import {
  FaBug,
  FaExclamationTriangle,
  FaShieldAlt,
} from "react-icons/fa";

export default function Vulnerabilities() {
  const [vulnerabilities, setVulnerabilities] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadVulnerabilities() {
    try {
      const data = await getVulnerabilities();
      setVulnerabilities(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadVulnerabilities();

    const interval = setInterval(loadVulnerabilities, 10000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl text-white">
        Loading Vulnerabilities...
      </div>
    );
  }

  const high = vulnerabilities.filter(
    (v) => v.severity === "High" || v.severity === "Critical"
  ).length;

  const medium = vulnerabilities.filter(
    (v) => v.severity === "Medium"
  ).length;

  const low = vulnerabilities.filter(
    (v) => v.severity === "Low"
  ).length;

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-white">
          Vulnerability Analysis
        </h1>

        <p className="mt-2 text-slate-400">
          Vulnerabilities detected from the latest network scan.
        </p>

      </div>

      {/* Summary Cards */}

      <div className="grid gap-6 md:grid-cols-3">

        <div className="rounded-2xl border border-red-500/20 bg-slate-900 p-6">

          <FaBug className="text-3xl text-red-400" />

          <h2 className="mt-4 text-3xl font-bold text-white">
            {high}
          </h2>

          <p className="text-slate-400">
            High / Critical
          </p>

        </div>

        <div className="rounded-2xl border border-orange-500/20 bg-slate-900 p-6">

          <FaExclamationTriangle className="text-3xl text-orange-400" />

          <h2 className="mt-4 text-3xl font-bold text-white">
            {medium}
          </h2>

          <p className="text-slate-400">
            Medium
          </p>

        </div>

        <div className="rounded-2xl border border-green-500/20 bg-slate-900 p-6">

          <FaShieldAlt className="text-3xl text-green-400" />

          <h2 className="mt-4 text-3xl font-bold text-white">
            {low}
          </h2>

          <p className="text-slate-400">
            Low
          </p>

        </div>

      </div>

      {/* Vulnerability Table */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

        <h2 className="mb-6 text-2xl font-bold text-white">
          Detected Vulnerabilities
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-700">

                <th className="py-3 text-left text-slate-400">
                  Host
                </th>

                <th className="text-left text-slate-400">
                  Service
                </th>

                <th className="text-left text-slate-400">
                  Version
                </th>

                <th className="text-left text-slate-400">
                  CVE
                </th>

                <th className="text-left text-slate-400">
                  Severity
                </th>

                <th className="text-left text-slate-400">
                  CVSS
                </th>

                <th className="text-left text-slate-400">
                  Recommendation
                </th>

              </tr>

            </thead>

            <tbody>

              {vulnerabilities.map((vuln, index) => (

                <tr
                  key={index}
                  className="border-b border-slate-800 hover:bg-slate-800/40 transition"
                >

                  <td className="py-5 font-mono text-cyan-400">
                    {vuln.ip}
                  </td>

                  <td className="font-semibold text-white">
                    {vuln.service}
                  </td>

                  <td className="text-slate-300">
                    {vuln.version}
                  </td>

                  <td className="font-mono text-cyan-400">
                    {vuln.cve}
                  </td>

                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        vuln.severity === "Critical"
                          ? "bg-red-600/20 text-red-400"
                          : vuln.severity === "High"
                          ? "bg-red-500/20 text-red-400"
                          : vuln.severity === "Medium"
                          ? "bg-orange-500/20 text-orange-400"
                          : vuln.severity === "Low"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-cyan-500/20 text-cyan-400"
                      }`}
                    >
                      {vuln.severity}
                    </span>

                  </td>

                  <td className="text-white">
                    {vuln.cvss}
                  </td>

                  <td className="text-slate-300">
                    {vuln.recommendation}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}