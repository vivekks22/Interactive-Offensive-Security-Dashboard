import { useEffect, useState } from "react";
import { getScanResults } from "../../services/scanApi";

export default function HostTable() {
  const [hosts, setHosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHosts() {
      try {
        const data = await getScanResults();

        if (data.success) {
          setHosts(data.hosts);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadHosts();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
        <p className="text-slate-400 text-center">
          Loading discovered hosts...
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

      <div className="mb-7">
        <h2 className="text-2xl font-bold text-white">
          Discovered Assets
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Live data from latest Nmap scan
        </p>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-800">

              <th className="py-4 text-left text-sm font-semibold text-slate-400">
                IP Address
              </th>

              <th className="text-left text-sm font-semibold text-slate-400">
                Hostname
              </th>

              <th className="text-left text-sm font-semibold text-slate-400">
                Operating System
              </th>

              <th className="text-left text-sm font-semibold text-slate-400">
                Open Ports
              </th>

              <th className="text-left text-sm font-semibold text-slate-400">
                Risk
              </th>

            </tr>

          </thead>

          <tbody>

            {hosts.map((host, index) => (

              <tr
                key={index}
                className="border-b border-slate-800 hover:bg-slate-800/40 transition"
              >

                <td className="py-5 font-mono text-cyan-400">
                  {host.ip}
                </td>

                <td className="font-medium text-white">
                  {host.hostname || "Unknown"}
                </td>

                <td className="text-slate-300">
                  {host.os}
                </td>

                <td className="text-slate-300">
                  {host.ports.map((p) => p.port).join(", ")}
                </td>

                <td>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      host.risk >= 70
                        ? "bg-red-500/10 text-red-400"
                        : host.risk >= 40
                        ? "bg-orange-500/10 text-orange-400"
                        : "bg-green-500/10 text-green-400"
                    }`}
                  >
                    {host.risk}%
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}