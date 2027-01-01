import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";

export default function Navbar() {
  const today = new Date();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const pages = [
    { name: "Dashboard", path: "/" },
    { name: "Assets", path: "/assets" },
    { name: "Scan Results", path: "/scan-results" },
    { name: "Vulnerabilities", path: "/vulnerabilities" },
    { name: "Timeline", path: "/timeline" },
    { name: "Reports", path: "/reports" },
    { name: "Scan History", path: "/scan-history" },
    { name: "Settings", path: "/settings" },
  ];

  const filteredPages = pages.filter((page) =>
    page.name.toLowerCase().includes(search.toLowerCase())
  );
  const [showNotifications, setShowNotifications] = useState(false);

  const notificationRef = useRef(null);

  const notifications = [
    {
      id: 1,
      title: "Scan Completed",
      message: "Network scan finished successfully.",
      color: "text-green-400",
    },
    {
      id: 2,
      title: "4 Vulnerabilities Found",
      message: "Critical vulnerabilities detected.",
      color: "text-red-400",
    },
    {
      id: 3,
      title: "Report Generated",
      message: "PDF report is ready to download.",
      color: "text-cyan-400",
    },
    {
      id: 4,
      title: "Database Updated",
      message: "Latest scan saved successfully.",
      color: "text-yellow-400",
    },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  return (
    <header className="sticky top-0 z-40 h-20 border-b border-slate-800 bg-[#111827]/90 backdrop-blur">

      <div className="flex h-full items-center justify-between px-8">

        {/* Left */}

        <div>

          <h1 className="text-3xl font-bold text-white">
            Offensive Security Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Interactive Penetration Testing Platform
          </p>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          {/* Search */}

          <div className="relative">

            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

            <input
              type="text"
              placeholder="Search pages..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSearch(true);
              }}
              onFocus={() => setShowSearch(true)}
              className="h-11 w-72 rounded-xl border border-slate-700 bg-[#0F172A] pl-11 pr-4 text-sm text-white outline-none transition focus:border-cyan-400"
            />

            {showSearch && search !== "" && (

              <div className="absolute mt-2 w-full rounded-xl border border-slate-700 bg-[#0F172A] shadow-2xl overflow-hidden">

                {filteredPages.length > 0 ? (

                  filteredPages.map((page) => (

                    <button
                      key={page.path}
                      onClick={() => {
                        navigate(page.path);
                        setSearch("");
                        setShowSearch(false);
                      }}
                      className="w-full border-b border-slate-800 px-4 py-3 text-left text-white transition hover:bg-slate-800"
                    >
                      {page.name}
                    </button>

                  ))

                ) : (

                  <div className="px-4 py-3 text-slate-400">
                    No results found
                  </div>

                )}

              </div>

            )}

          </div>

          {/* Date */}

          <div className="hidden text-right lg:block">

            <p className="text-sm font-semibold text-white">

              {today.toLocaleDateString()}

            </p>

            <span className="text-xs text-slate-400">

              Live Dashboard

            </span>

          </div>

          {/* Notification */}

          <div className="relative" ref={notificationRef}>

            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-[#0F172A] transition hover:border-cyan-400"
            >
              <FaBell className="text-cyan-400 text-lg" />

              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {notifications.length}
              </span>
            </button>

            {showNotifications && (

              <div className="absolute right-0 mt-3 w-96 rounded-xl border border-slate-700 bg-[#0F172A] shadow-2xl">

                <div className="border-b border-slate-700 p-4">

                  <h2 className="text-lg font-bold text-white">

                    Notifications

                  </h2>

                </div>

                <div className="max-h-96 overflow-y-auto">

                  {notifications.map((item) => (

                    <div
                      key={item.id}
                      className="border-b border-slate-800 p-4 transition hover:bg-slate-800"
                    >

                      <div className="flex items-start gap-3">

                        <div className={`mt-1 h-3 w-3 rounded-full ${item.color.replace("text", "bg")}`} />

                        <div>

                          <h3 className="font-semibold text-white">

                            {item.title}

                          </h3>

                          <p className="mt-1 text-sm text-slate-400">

                            {item.message}

                          </p>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

            )}

          </div>

          {/* Profile */}

          <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2">

            <FaUserCircle className="text-4xl text-cyan-400" />

            <div>

              <p className="font-semibold text-white">
                Vivek KS
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}