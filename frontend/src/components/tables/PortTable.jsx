export default function PortTable({ ports = [] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900">
      <table className="min-w-full text-sm text-left text-gray-300">
        <thead className="bg-slate-800 text-gray-200 uppercase">
          <tr>
            <th className="px-4 py-3">Port</th>
            <th className="px-4 py-3">Service</th>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3">Version</th>
          </tr>
        </thead>

        <tbody>
          {ports.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-8 text-gray-400">
                No Open Ports
              </td>
            </tr>
          ) : (
            ports.map((port, index) => (
              <tr
                key={index}
                className="border-t border-slate-700 hover:bg-slate-800"
              >
                <td className="px-4 py-3">{port.port}</td>
                <td className="px-4 py-3">{port.service}</td>
                <td className="px-4 py-3">{port.product || "-"}</td>
                <td className="px-4 py-3">{port.version || "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}