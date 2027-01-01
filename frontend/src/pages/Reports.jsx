import { useEffect, useState } from "react";
import { getScanHistory, downloadReport } from "../services/scanApi";
import ReportTable from "../components/tables/ReportTable";

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const response = await getScanHistory();

      if (response.success) {
        setReports(response.history);
        setFilteredReports(response.history);
      }
    } catch (error) {
      console.error("Error loading reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const filtered = reports.filter((report) =>
      report.target_ip.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredReports(filtered);
  }, [search, reports]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl">
        Loading Reports...
      </div>
    );
  }

  return (
    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold mb-2">
        Security Reports
      </h1>

      <p className="text-gray-400 mb-6">
        View previous scans and download the latest generated report.
      </p>

      <input
        type="text"
        placeholder="Search Target IP..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-96 mb-6 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none"
      />

      <ReportTable
        reports={filteredReports}
        onDownload={downloadReport}
      />

    </div>
  );
}