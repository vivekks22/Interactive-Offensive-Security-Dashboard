import { NavLink } from "react-router-dom";
import {
  FaShieldAlt,
  FaChartPie,
  FaServer,
  FaSearch,
  FaBug,
  FaClock,
  FaFileAlt,
  FaHistory,
  FaCog,
} from "react-icons/fa";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: <FaChartPie />,
  },
  {
    name: "Assets",
    path: "/assets",
    icon: <FaServer />,
  },
  {
    name: "Scan Results",
    path: "/scan-results",
    icon: <FaSearch />,
  },
  {
    name: "Vulnerabilities",
    path: "/vulnerabilities",
    icon: <FaBug />,
  },
  {
    name: "Timeline",
    path: "/timeline",
    icon: <FaClock />,
  },
  {
  name: "Scan History",
  path: "/scan-history",
  icon: <FaHistory />,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: <FaFileAlt />,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <FaCog />,
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-[#111827] border-r border-slate-800 flex flex-col">

      {/* Logo */}

      <div className="border-b border-slate-800 px-8 py-8">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500 text-black">

            <FaShieldAlt size={28} />

          </div>

          <div>

            <h1 className="text-2xl font-bold text-white">

              Offensive SOC

            </h1>

            <p className="text-sm text-slate-400">

              Security Dashboard

            </p>

          </div>

        </div>

      </div>

      {/* Navigation */}

      <nav className="flex-1 px-5 py-6">

        <div className="space-y-2">

          {menuItems.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-cyan-500 text-black font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <span className="text-lg">

                {item.icon}

              </span>

              <span>

                {item.name}

              </span>

            </NavLink>

          ))}

        </div>

      </nav>

      {/* Footer */}

      <div className="border-t border-slate-800 p-6">

        <div className="rounded-2xl bg-slate-800 p-5">

          <p className="text-sm text-slate-400">

            Interactive Offensive

          </p>

          <h3 className="mt-2 font-semibold">

            Security Dashboard

          </h3>

          <p className="mt-3 text-xs text-slate-500">

            MCA Major Project

          </p>

        </div>

      </div>

    </aside>
  );
}