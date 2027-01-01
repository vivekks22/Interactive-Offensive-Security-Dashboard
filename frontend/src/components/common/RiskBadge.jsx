export default function RiskBadge({ score }) {
  let color = "bg-green-500";

  if (score >= 75)
    color = "bg-red-500";
  else if (score >= 50)
    color = "bg-orange-500";
  else if (score >= 25)
    color = "bg-yellow-500";

  return (
    <div className="flex items-center gap-3">
      <div className={`h-3 w-3 rounded-full ${color}`} />
      <span className="font-semibold text-white">
        {score}
      </span>
    </div>
  );
}