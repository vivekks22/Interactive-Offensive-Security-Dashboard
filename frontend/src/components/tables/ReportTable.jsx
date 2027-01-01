import { FaDownload as Download } from "react-icons/fa";

export default function ReportTable({ reports, onDownload }) {
  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case "critical":
        return "bg-red-600";
      case "high":
        return "bg-orange-500";
      case "medium":
        return "bg-yellow-500 text-black";
      case "low":
        return "bg-green-600";
      default:
        return "bg-gray-600";
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900">
      <table className="min-w-full text-sm text-left text-gray-300">
        <thead className="bg-slate-800 text-gray-200 uppercase">
          <tr>
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Target IP</th>
            <th className="px-4 py-3">Scan Date</th>
            <th className="px-4 py-3">Risk</th>
            <th className="px-4 py-3">Score</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-center">Report</th>
          </tr>
        </thead>

        <tbody>
          {reports.length === 0 ? (
            <tr>
              <td
                colSpan="7"
                className="py-10 text-center text-gray-400"
              >
                No reports available.
              </td>
            </tr>
          ) : (
            reports.map((report) => (
              <tr
                key={report.id}
                className="border-t border-slate-700 hover:bg-slate-800 transition"
              >
                <td className="px-4 py-3">{report.id}</td>

                <td className="px-4 py-3 font-medium">
                  {report.target_ip}
                </td>

                <td className="px-4 py-3">
                  {report.scan_date}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(
                      report.risk_level
                    )}`}
                  >
                    {report.risk_level}
                  </span>
                </td>

                <td className="px-4 py-3">
                  {report.risk_score}
                </td>

                <td className="px-4 py-3">
                  {report.status}
                </td>

                <td className="px-4 py-3 text-center">
                  <button
                    onClick={onDownload}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 transition"
                  >
                    <Download size={16} />
                    PDF
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}