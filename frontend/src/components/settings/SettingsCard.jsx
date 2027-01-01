export default function SettingsCard({
  title,
  children,
}) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-md">

      <h2 className="text-xl font-bold text-white mb-5">
        {title}
      </h2>

      {children}

    </div>
  );
}