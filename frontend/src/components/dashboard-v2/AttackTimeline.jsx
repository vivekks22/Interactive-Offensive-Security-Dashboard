import {
  FaServer,
  FaNetworkWired,
  FaBug,
  FaShieldAlt,
} from "react-icons/fa";

export default function AttackTimeline({ host }) {
  if (!host) return null;

  const timeline = [
    {
      icon: <FaServer />,
      title: "Host Discovered",
      description: host.ip,
      color: "cyan",
    },

    ...host.ports.map((port) => ({
      icon: <FaNetworkWired />,
      title: `${port.service.toUpperCase()} Service`,
      description: `Port ${port.port} Open`,
      color: "green",
    })),

    {
      icon: <FaBug />,
      title: "Services Identified",
      description: `${host.ports.length} Open Ports`,
      color: "orange",
    },

    {
      icon: <FaShieldAlt />,
      title: "Risk Score Calculated",
      description: `${host.risk}%`,
      color: "red",
    },
  ];

  const getColor = (color) => {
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
        Attack Timeline
      </h2>

      <p className="mt-2 text-slate-400">
        Generated from latest Nmap scan
      </p>

      <div className="mt-8 space-y-6">

        {timeline.map((event, index) => (

          <div
            key={index}
            className="flex gap-4"
          >

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full ${getColor(
                event.color
              )}`}
            >
              {event.icon}
            </div>

            <div className="flex-1">

              <h3 className="font-semibold text-white">
                {event.title}
              </h3>

              <p className="text-sm text-slate-400">
                {event.description}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}