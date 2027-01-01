export default function ScanSummary({ summary }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

      <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">
        <h3 className="text-gray-400 text-sm">Risk Score</h3>
        <p className="text-3xl font-bold text-red-400">
          {summary.risk_score}
        </p>
      </div>

      <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">
        <h3 className="text-gray-400 text-sm">Active Hosts</h3>
        <p className="text-3xl font-bold">
          {summary.active_hosts}
        </p>
      </div>

      <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">
        <h3 className="text-gray-400 text-sm">Open Ports</h3>
        <p className="text-3xl font-bold">
          {summary.open_ports}
        </p>
      </div>

      <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">
        <h3 className="text-gray-400 text-sm">Critical Services</h3>
        <p className="text-3xl font-bold">
          {summary.critical_services}
        </p>
      </div>

    </div>
  );
}