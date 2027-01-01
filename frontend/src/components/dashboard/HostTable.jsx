const hosts = [
  {
    ip: "192.168.73.129",
    host: "DC-1",
    status: "Vulnerable",
    ports: "22, 80, 111",
    os: "Linux",
  },
  {
    ip: "192.168.73.131",
    host: "Kali Linux",
    status: "Online",
    ports: "22",
    os: "Kali",
  },
  {
    ip: "192.168.73.2",
    host: "Gateway",
    status: "Active",
    ports: "-",
    os: "VMware",
  },
  {
    ip: "192.168.73.1",
    host: "VMnet",
    status: "Active",
    ports: "-",
    os: "Virtual Network",
  },
];

export default function HostTable() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-[#111827]/70 backdrop-blur-xl overflow-hidden">

      {/* Header */}

      <div className="flex items-center justify-between border-b border-slate-800 px-8 py-6">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Discovered Assets
          </h2>

          <p className="mt-1 text-slate-400">
            Live hosts discovered during reconnaissance
          </p>

        </div>

        <button className="rounded-xl bg-cyan-500 px-5 py-2 font-semibold text-black hover:bg-cyan-400 transition">

          Export

        </button>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-800 text-slate-400">

              <th className="px-8 py-4 text-left font-medium">
                IP Address
              </th>

              <th className="text-left font-medium">
                Host
              </th>

              <th className="text-left font-medium">
                Status
              </th>

              <th className="text-left font-medium">
                Ports
              </th>

              <th className="text-left font-medium">
                OS
              </th>

            </tr>

          </thead>

          <tbody>

            {hosts.map((host, index) => (

              <tr
                key={index}
                className="border-b border-slate-800/50 transition hover:bg-slate-800/40"
              >

                <td className="px-8 py-5 font-mono text-slate-300">
                  {host.ip}
                </td>

                <td className="font-semibold text-white">
                  {host.host}
                </td>

                <td>

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium
                    ${
                      host.status === "Online"
                        ? "bg-green-500/10 text-green-400"
                        : host.status === "Active"
                        ? "bg-cyan-500/10 text-cyan-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {host.status}
                  </span>

                </td>

                <td className="text-slate-300">
                  {host.ports}
                </td>

                <td className="text-slate-300">
                  {host.os}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}