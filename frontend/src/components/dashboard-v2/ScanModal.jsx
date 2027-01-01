import { useState } from "react";

export default function ScanModal({
  isOpen,
  onClose,
  onScan,
  loading,
}) {
  const [target, setTarget] = useState("192.168.73.129");

  // Always perform Full Scan (-A)
  const scanType = "-A";

  if (!isOpen) return null;

  const handleSubmit = () => {
    onScan(target, scanType);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">

        <h2 className="text-3xl font-bold text-white">
          New Network Scan
        </h2>

        <p className="mt-2 text-slate-400">
          Run a comprehensive Nmap Full Scan (-A) against the target host.
        </p>

        {/* Target */}

        <div className="mt-8">

          <label className="mb-2 block text-sm text-slate-300">
            Target IP Address
          </label>

          <input
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-400"
          />

        </div>

        {/* Scan Mode */}

        <div className="mt-6">

          <label className="mb-2 block text-sm text-slate-300">
            Scan Mode
          </label>

          <div className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white">
            <p className="font-semibold text-cyan-400">
              Full Scan (-A)
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Includes OS detection, service detection, version detection,
              default NSE scripts, and traceroute.
            </p>
          </div>

        </div>

        {/* Buttons */}

        <div className="mt-8 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-700 px-5 py-3 text-white hover:bg-slate-800 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-900 hover:bg-cyan-400 disabled:opacity-50"
          >
            {loading ? "Scanning..." : "🚀 Start Full Scan"}
          </button>

        </div>

      </div>

    </div>
  );
}