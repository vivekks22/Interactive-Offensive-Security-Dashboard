export default function TimelineCard({
  title,
  description,
  color = "bg-cyan-500",
}) {
  return (
    <div className="flex items-start gap-4">

      <div className="flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full ${color}`} />
        <div className="w-1 h-16 bg-slate-700"></div>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-700 rounded-xl p-5">
        <h3 className="text-white text-lg font-semibold">
          {title}
        </h3>

        <p className="text-gray-400 mt-1">
          {description}
        </p>
      </div>

    </div>
  );
}