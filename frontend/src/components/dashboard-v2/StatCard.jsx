export default function StatCard({
  title,
  value,
  icon,
  color = "cyan",
}) {
  const themes = {
    cyan: {
      iconBg: "bg-cyan-500/10",
      iconText: "text-cyan-400",
      badge: "bg-cyan-500/10 text-cyan-400",
    },

    green: {
      iconBg: "bg-emerald-500/10",
      iconText: "text-emerald-400",
      badge: "bg-emerald-500/10 text-emerald-400",
    },

    red: {
      iconBg: "bg-red-500/10",
      iconText: "text-red-400",
      badge: "bg-red-500/10 text-red-400",
    },

    orange: {
      iconBg: "bg-orange-500/10",
      iconText: "text-orange-400",
      badge: "bg-orange-500/10 text-orange-400",
    },

    purple: {
      iconBg: "bg-violet-500/10",
      iconText: "text-violet-400",
      badge: "bg-violet-500/10 text-violet-400",
    },
  };

  const theme = themes[color] || themes.cyan;

  return (
    <div className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all duration-300 hover:border-cyan-500/40 hover:-translate-y-1">

      {/* Top */}

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
            {value}
          </h2>

        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-xl ${theme.iconBg}`}
        >
          <span className={`text-2xl ${theme.iconText}`}>
            {icon}
          </span>
        </div>

      </div>

      {/* Bottom */}

      <div className="mt-6 flex items-center justify-between">

        <span className="text-xs text-slate-500">
          Updated just now
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}`}
        >
          LIVE
        </span>

      </div>

    </div>
  );
}