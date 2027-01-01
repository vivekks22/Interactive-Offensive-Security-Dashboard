import {
  FaLaptopCode,
  FaNetworkWired,
  FaServer,
} from "react-icons/fa";

export default function NetworkTopology({ host }) {
  if (!host) return null;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

      <h2 className="text-2xl font-bold text-white">
        Network Topology
      </h2>

      <p className="mt-2 text-slate-400">
        Live penetration testing environment
      </p>

      <div className="mt-10 flex flex-col items-center">

        {/* Kali */}

        <div className="flex flex-col items-center">

          <div className="rounded-full bg-cyan-500/10 p-6">

            <FaLaptopCode
              className="text-4xl text-cyan-400"
            />

          </div>

          <h3 className="mt-3 text-xl font-bold text-white">
            Kali Linux
          </h3>

          <span className="mt-2 rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
            Attacker
          </span>

        </div>

        <div className="my-5 h-12 w-1 bg-cyan-500"></div>

        {/* VMware */}

        <div className="flex flex-col items-center">

          <div className="rounded-full bg-blue-500/10 p-6">

            <FaNetworkWired
              className="text-4xl text-blue-400"
            />

          </div>

          <h3 className="mt-3 text-xl font-bold text-white">
            VMware Network
          </h3>

        </div>

        <div className="my-5 h-12 w-1 bg-cyan-500"></div>

        {/* Target */}

        <div className="w-full max-w-md rounded-xl border border-red-500/20 bg-slate-800 p-6">

          <div className="flex items-center gap-4">

            <div className="rounded-lg bg-red-500/20 p-4">

              <FaServer
                className="text-3xl text-red-400"
              />

            </div>

            <div>

              <h3 className="text-xl font-bold text-white">
                {host.ip}
              </h3>

              <p className="text-slate-400">
                {host.os}
              </p>

            </div>

          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">

            <div>

              <p className="text-sm text-slate-500">
                Hostname
              </p>

              <p className="text-white">
                {host.hostname}
              </p>

            </div>

            <div>

              <p className="text-sm text-slate-500">
                Risk
              </p>

              <p className="font-bold text-red-400">
                {host.risk}%
              </p>

            </div>

          </div>

          <div className="mt-6">

            <p className="mb-2 text-sm text-slate-500">
              Open Ports
            </p>

            <div className="flex flex-wrap gap-2">

              {host.ports.map((port, index) => (

                <span
                  key={index}
                  className="rounded bg-red-500/20 px-3 py-1 text-sm text-red-300"
                >
                  {port.port}/{port.service}
                </span>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}