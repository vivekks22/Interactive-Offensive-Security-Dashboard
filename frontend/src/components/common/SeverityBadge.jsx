export default function SeverityBadge({ severity }) {
  const level = severity?.toLowerCase();

  const styles = {
    critical: "bg-red-500/20 text-red-400 border border-red-500/40",
    high: "bg-orange-500/20 text-orange-400 border border-orange-500/40",
    medium: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40",
    low: "bg-green-500/20 text-green-400 border border-green-500/40",
    info: "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[level] || styles.info
      }`}
    >
      {severity}
    </span>
  );
}