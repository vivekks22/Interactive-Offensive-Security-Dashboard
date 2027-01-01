import {
  FaSearch,
  FaBug,
  FaSkullCrossbones,
  FaFileAlt,
} from "react-icons/fa";

const scans = [
  {
    icon: <FaSearch />,
    title: "Nmap Scan",
    status: "Completed",
    target: "192.168.73.129",
    color: "cyan",
  },
  {
    icon: <FaBug />,
    title: "Vulnerability Scan",
    status: "Running",
    target: "Drupal 7",
    color: "orange",
  },
  {
    icon: <FaSkullCrossbones />,
    title: "Metasploit",
    status: "Success",
    target: "Drupalgeddon2",
    color: "red",
  },
  {
    icon: <FaFileAlt />,
    title: "Report",
    status: "Generated",
    target: "report.pdf",
    color: "green",
  },
];

const badge = {
  cyan: "bg-cyan-500/10 text-cyan-400",
  orange: "bg-orange-500/10 text-orange-400",
  red: "bg-red-500/10 text-red-400",
  green: "bg-green-500/10 text-green-400",
};

export default function RecentScans() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-[#111827]/70 backdrop-blur-xl p-7">

      <div className="mb-8">

        <h2 className="text-2xl font-bold text-white">
          Recent Scan Activity
        </h2>

        <p className="mt-2 text-slate-400">
          Latest offensive security operations
        </p>

      </div>

      <div className="grid gap-5">

        {scans.map((scan, index) => (

          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-5 transition hover:border-cyan-500/30 hover:bg-slate-800/50"
          >

            <div className="flex items-center gap-4">

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${badge[scan.color]}`}
              >
                {scan.icon}
              </div>

              <div>

                <h3 className="font-semibold text-white">
                  {scan.title}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  {scan.target}
                </p>

              </div>

            </div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${badge[scan.color]}`}
            >
              {scan.status}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}