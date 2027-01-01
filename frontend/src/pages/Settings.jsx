import SettingsCard from "../components/settings/SettingsCard";

export default function Settings() {
  return (
    <div className="p-8 text-white">

      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-2">
        Settings
      </h1>

      <p className="text-gray-400 mb-8">
        Manage dashboard configuration and system information.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* System Information */}
        <SettingsCard title="System Information">

          <div className="space-y-4">

            <div className="flex justify-between">
              <span className="text-gray-400">Project</span>
              <span>Interactive Offensive Security Dashboard</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Version</span>
              <span>1.0</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Developer</span>
              <span>Vivek KS</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Framework</span>
              <span>React + FastAPI</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Database</span>
              <span>SQLite</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Scan Engine</span>
              <span>Nmap</span>
            </div>

          </div>

        </SettingsCard>

        {/* System Status */}
        <SettingsCard title="System Status">

          <div className="space-y-4">

            <div className="flex justify-between">
              <span>Backend Server</span>
              <span className="text-green-400 font-semibold">
                ● Online
              </span>
            </div>

            <div className="flex justify-between">
              <span>Database</span>
              <span className="text-green-400 font-semibold">
                ● Connected
              </span>
            </div>

            <div className="flex justify-between">
              <span>REST API</span>
              <span className="text-green-400 font-semibold">
                ● Active
              </span>
            </div>

            <div className="flex justify-between">
              <span>Report Generator</span>
              <span className="text-green-400 font-semibold">
                ● Ready
              </span>
            </div>

          </div>

        </SettingsCard>

        {/* Scan Configuration */}
        <SettingsCard title="Scan Configuration">

          <div className="space-y-4">

            <div className="flex justify-between">
              <span className="text-gray-400">
                Default Scan
              </span>
              <span>-A (Aggressive)</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">
                Risk Engine
              </span>
              <span>CVSS v3</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">
                Report Format
              </span>
              <span>PDF</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">
                Scan Output
              </span>
              <span>XML</span>
            </div>

          </div>

        </SettingsCard>

        {/* About */}
        <SettingsCard title="About">

          <div className="space-y-4">

            <p className="text-gray-300">
              Interactive Offensive Security Dashboard
            </p>

            <p className="text-gray-400">
              MCA Major Project
            </p>

            <p className="text-gray-400">
              Offensive Security Dashboard for
              Attack Visualization and Reporting.
            </p>

            <hr className="border-slate-700" />

            <p className="text-sm text-gray-500">
              Developed by Vivek KS
            </p>

          </div>

        </SettingsCard>

      </div>

    </div>
  );
}