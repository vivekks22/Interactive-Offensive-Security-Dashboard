export default function AssetTable({ assets = [] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900">
      <table className="min-w-full text-sm text-left text-gray-300">
        <thead className="bg-slate-800 text-gray-200 uppercase">
          <tr>
            <th className="px-4 py-3">IP Address</th>
            <th className="px-4 py-3">Hostname</th>
            <th className="px-4 py-3">Operating System</th>
            <th className="px-4 py-3">MAC Address</th>
            <th className="px-4 py-3">Vendor</th>
            <th className="px-4 py-3">Open Ports</th>
          </tr>
        </thead>

        <tbody>
          {assets.length === 0 ? (
            <tr>
              <td colSpan="6" className="py-8 text-center text-gray-400">
                No assets found.
              </td>
            </tr>
          ) : (
            assets.map((asset, index) => (
              <tr
                key={index}
                className="border-t border-slate-700 hover:bg-slate-800"
              >
                <td className="px-4 py-3">{asset.ip}</td>
                <td className="px-4 py-3">{asset.hostname}</td>
                <td className="px-4 py-3">{asset.os}</td>
                <td className="px-4 py-3">{asset.mac}</td>
                <td className="px-4 py-3">{asset.vendor}</td>
                <td className="px-4 py-3">{asset.openPorts}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}