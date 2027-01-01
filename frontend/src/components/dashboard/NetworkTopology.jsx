import {
  FaLaptopCode,
  FaServer,
  FaNetworkWired,
} from "react-icons/fa";

export default function NetworkTopology() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-[#111827]/70 backdrop-blur-xl p-8">

      {/* Header */}

      <div className="mb-8">

        <h2 className="text-2xl font-bold text-white">
          Network Topology
        </h2>

        <p className="mt-2 text-slate-400">
          Current penetration testing environment
        </p>

      </div>

      {/* Diagram */}

      <div className="flex flex-col items-center">

        {/* Kali */}

        <div className="flex flex-col items-center">

          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-cyan-500/10 text-4xl text-cyan-400 ring-1 ring-cyan-500/20">

            <FaLaptopCode />

          </div>

          <h3 className="mt-4 text-lg font-semibold text-white">
            Kali Linux
          </h3>

          <p className="text-sm text-slate-400">
            Attacker
          </p>

        </div>

        {/* Line */}

        <div className="h-20 w-1 rounded-full bg-cyan-500/30"></div>

        {/* Network */}

        <div className="flex flex-col items-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10 text-3xl text-blue-400 ring-1 ring-blue-500/20">

            <FaNetworkWired />

          </div>

          <h3 className="mt-3 font-semibold text-white">
            VMware Network
          </h3>

        </div>

        {/* Split */}

        <div className="relative mt-10 w-full">

          <div className="absolute left-1/2 top-0 h-1 w-full -translate-x-1/2 rounded-full bg-cyan-500/20"></div>

          <div className="grid grid-cols-2 gap-12 pt-8">

            {/* Windows */}

            <div className="flex flex-col items-center">

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-500/10 text-3xl text-emerald-400 ring-1 ring-emerald-500/20">

                <FaLaptopCode />

              </div>

              <h3 className="mt-3 text-lg font-semibold text-white">
                Windows Host
              </h3>

              <span className="mt-2 rounded-full bg-emerald-500/10 px-4 py-1 text-sm text-emerald-400">
                Online
              </span>

            </div>

            {/* Target */}

            <div className="flex flex-col items-center">

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/10 text-3xl text-red-400 ring-1 ring-red-500/20">

                <FaServer />

              </div>

              <h3 className="mt-3 text-lg font-semibold text-white">
                DC-1
              </h3>

              <span className="mt-2 rounded-full bg-red-500/10 px-4 py-1 text-sm text-red-400">
                Vulnerable
              </span>

              <p className="mt-2 text-sm text-slate-500">
                Ports 22 • 80 • 111
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}