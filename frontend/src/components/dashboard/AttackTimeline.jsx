import {
  FaSearch,
  FaServer,
  FaBug,
  FaSkullCrossbones,
  FaTerminal,
  FaCheckCircle,
} from "react-icons/fa";

const events = [
  {
    icon: <FaSearch />,
    title: "Host Discovery",
    desc: "Netdiscover found target host",
    time: "10:02",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: <FaServer />,
    title: "Port Scan",
    desc: "Ports 22, 80 and 111 detected",
    time: "10:04",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    icon: <FaBug />,
    title: "Drupal Detected",
    desc: "Drupal 7 CMS fingerprint identified",
    time: "10:05",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    icon: <FaSkullCrossbones />,
    title: "Exploit Success",
    desc: "Drupalgeddon2 executed",
    time: "10:07",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: <FaTerminal />,
    title: "Meterpreter",
    desc: "Interactive shell opened",
    time: "10:09",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: <FaCheckCircle />,
    title: "Privilege Enumeration",
    desc: "System information collected",
    time: "10:11",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
];

export default function AttackTimeline() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-[#111827]/70 backdrop-blur-xl p-7">

      <div className="mb-8">

        <h2 className="text-2xl font-bold text-white">
          Live Attack Timeline
        </h2>

        <p className="mt-2 text-slate-400">
          Real-time penetration testing events
        </p>

      </div>

      <div className="space-y-5">

        {events.map((event, index) => (

          <div
            key={index}
            className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 transition hover:border-cyan-500/30 hover:bg-slate-800/60"
          >

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${event.bg} ${event.color} text-xl`}
            >
              {event.icon}
            </div>

            <div className="flex-1">

              <div className="flex items-center justify-between">

                <h3 className="font-semibold text-white">
                  {event.title}
                </h3>

                <span className="text-sm text-slate-500">
                  {event.time}
                </span>

              </div>

              <p className="mt-1 text-sm text-slate-400">
                {event.desc}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}