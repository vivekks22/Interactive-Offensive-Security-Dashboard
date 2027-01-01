export default function StatCard({
  title,
  value,
  icon,
  color = "cyan",
}) {
  const colors = {
    cyan: {
      bg: "bg-cyan-500/10",
      text: "text-cyan-400",
      ring: "ring-cyan-500/20",
      glow: "group-hover:shadow-cyan-500/20",
    },

    green: {
      bg: "bg-emerald-500/10",
      text: "text-emerald-400",
      ring: "ring-emerald-500/20",
      glow: "group-hover:shadow-emerald-500/20",
    },

    red: {
      bg: "bg-red-500/10",
      text: "text-red-400",
      ring: "ring-red-500/20",
      glow: "group-hover:shadow-red-500/20",
    },

    orange: {
      bg: "bg-orange-500/10",
      text: "text-orange-400",
      ring: "ring-orange-500/20",
      glow: "group-hover:shadow-orange-500/20",
    },

    purple: {
      bg: "bg-violet-500/10",
      text: "text-violet-400",
      ring: "ring-violet-500/20",
      glow: "group-hover:shadow-violet-500/20",
    },
  };

  const theme = colors[color] || colors.cyan;

  return (
    <div
      className={`
      group
      relative
      overflow-hidden
      rounded-2xl
      border
      border-slate-800
      bg-[#111827]/70
      backdrop-blur-xl
      p-6
      transition-all
      duration-300
      hover:-translate-y-1
      hover:border-cyan-400/20
      hover:shadow-2xl
      ${theme.glow}
      `}
    >
      {/* Glow */}
      <div
        className={`
        absolute
        -right-8
        -top-8
        h-28
        w-28
        rounded-full
        blur-3xl
        opacity-20
        ${theme.bg}
        `}
      />

      <div className="relative flex items-start justify-between">

        <div>

          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h2 className="mt-3 text-5xl font-bold tracking-tight text-white">
            {value}
          </h2>

        </div>

        <div
          className={`
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-xl
          ring-1
          ${theme.bg}
          ${theme.text}
          ${theme.ring}
          text-2xl
          `}
        >
          {icon}
        </div>

      </div>

      <div className="relative mt-8 flex items-center justify-between">

        <span className="text-xs text-slate-500">
          Updated just now
        </span>

        <span
          className={`
          rounded-full
          px-3
          py-1
          text-xs
          font-semibold
          ${theme.bg}
          ${theme.text}
          `}
        >
          LIVE
        </span>

      </div>

    </div>
  );
}