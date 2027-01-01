import {
  FaFileCode,
  FaServer,
  FaNetworkWired,
  FaShieldAlt,
} from "react-icons/fa";

export default function RecentActivity({ host }) {
  if (!host) return null;

  const activities = [
    {
      icon: <FaFileCode />,
      title: "Nmap XML Imported",
      desc: "Successfully parsed latest scan",
      color: "cyan",
    },

    {
      icon: <FaServer />,
      title: "Host Discovered",
      desc: host.ip,
      color: "green",
    },

    ...host.ports.map((port) => ({
      icon: <FaNetworkWired />,
      title: `${port.service.toUpperCase()} Detected`,
      desc: `${port.product || "Unknown"} ${port.version || ""}`,
      color: "orange",
    })),

    {
      icon: <FaShieldAlt />,
      title: "Risk Score Updated",
      desc: `${host.risk}% Overall Risk`,
      color: "red",
    },
  ];

  const colorClass = (color) => {
    switch (color) {
      case "cyan":
        return "bg-cyan-500/20 text-cyan-400";
      case "green":
        return "bg-green-500/20 text-green-400";
      case "orange":
        return "bg-orange-500/20 text-orange-400";
      case "red":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-slate-700 text-white";
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

      <h2 className="text-2xl font-bold text-white">
        Recent Activity
      </h2>

      <p className="mt-2 text-slate-400">
        Live activity from latest scan
      </p>

      <div className="mt-8 space-y-5">

        {activities.map((activity, index) => (

          <div
            key={index}
            className="flex items-start gap-4 rounded-xl border border-slate-800 p-4 hover:bg-slate-800 transition"
          >

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full ${colorClass(
                activity.color
              )}`}
            >
              {activity.icon}
            </div>

            <div>

              <h3 className="font-semibold text-white">
                {activity.title}
              </h3>

              <p className="text-sm text-slate-400">
                {activity.desc}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}