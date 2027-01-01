const severity = [
  {
    level: "Critical",
    count: 1,
    width: "w-full",
    color: "bg-red-500",
    text: "text-red-400",
  },
  {
    level: "High",
    count: 2,
    width: "w-3/4",
    color: "bg-orange-500",
    text: "text-orange-400",
  },
  {
    level: "Medium",
    count: 3,
    width: "w-1/2",
    color: "bg-yellow-500",
    text: "text-yellow-400",
  },
  {
    level: "Low",
    count: 1,
    width: "w-1/4",
    color: "bg-green-500",
    text: "text-green-400",
  },
];

export default function SeverityChart() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

      <div className="mb-7">

        <h2 className="text-2xl font-bold text-white">
          Vulnerability Severity
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Current security assessment summary
        </p>

      </div>

      <div className="space-y-6">

        {severity.map((item, index) => (

          <div key={index}>

            <div className="mb-2 flex justify-between">

              <span className={`font-medium ${item.text}`}>
                {item.level}
              </span>

              <span className="text-slate-300">
                {item.count}
              </span>

            </div>

            <div className="h-3 rounded-full bg-slate-800">

              <div
                className={`h-3 rounded-full ${item.width} ${item.color}`}
              ></div>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-8 rounded-xl border border-slate-800 bg-[#101827] p-4">

        <div className="flex items-center justify-between">

          <span className="text-slate-400">
            Total Vulnerabilities
          </span>

          <span className="text-2xl font-bold text-white">
            7
          </span>

        </div>

      </div>

    </div>
  );
}