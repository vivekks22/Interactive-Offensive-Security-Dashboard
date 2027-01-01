import { useEffect, useState } from "react";
import {
    FaEye,
    FaTrash,
    FaSyncAlt,
    FaTimes,
} from "react-icons/fa";

export default function ScanHistory() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedScan, setSelectedScan] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchHistory();
    }, []);

    async function fetchHistory() {
        setLoading(true);

        try {
            const response = await fetch("http://127.0.0.1:8000/scan-history");
            const data = await response.json();

            if (data.success) {
                setHistory(data.history);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleView(scan) {
        try {
            const response = await fetch(
                `http://127.0.0.1:8000/scan-history/${scan.id}`
            );

            const data = await response.json();

            if (data.success) {
                setSelectedScan(data.data);
                setShowModal(true);
            }
        } catch (error) {
            console.error(error);
        }
    }

    async function handleDelete(scan) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this scan?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/scan-history/${scan.id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (data.success) {
                fetchHistory();
            } else {
                alert("Failed to delete scan.");
            }
        } catch (error) {
            console.error(error);
            alert("Error deleting scan.");
        }
    }

    const closeModal = () => {
        setShowModal(false);
        setSelectedScan(null);
    };

    if (loading) {
        return (
            <div className="p-8 text-white text-xl">
                Loading Scan History...
            </div>
        );
    }

    return (
        <div className="p-8 text-white">

            <div className="mb-8 flex items-center justify-between">

                <div>

                    <h1 className="text-4xl font-bold">
                        Scan History
                    </h1>

                    <p className="mt-2 text-slate-400">
                        View all completed vulnerability scans
                    </p>

                </div>

                <button
                    onClick={fetchHistory}
                    className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-black transition hover:bg-cyan-400"
                >
                    <FaSyncAlt />
                    Refresh
                </button>

            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#111827]">

                <table className="w-full">

                    <thead className="bg-slate-800">

                        <tr>

                            <th className="p-4 text-left">ID</th>

                            <th className="p-4 text-left">Target IP</th>

                            <th className="p-4 text-left">Risk</th>

                            <th className="p-4 text-left">Date</th>

                            <th className="p-4 text-left">Status</th>

                            <th className="p-4 text-center">Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {history.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="6"
                                    className="p-10 text-center text-slate-400"
                                >
                                    No Scan History Found
                                </td>

                            </tr>

                        ) : (

                            history.map((scan) => (

                                <tr
                                    key={scan.id}
                                    className="border-t border-slate-700 transition hover:bg-slate-900"
                                >

                                    <td className="p-4 font-semibold">
                                        {scan.id}
                                    </td>

                                    <td className="p-4">
                                        {scan.target_ip}
                                    </td>

                                    <td className="p-4">

                                        <span
                                            className={`rounded-full px-3 py-1 text-sm font-semibold
                        ${scan.risk_level === "Critical"
                                                    ? "bg-red-600 text-white"
                                                    : scan.risk_level === "High"
                                                        ? "bg-orange-500 text-white"
                                                        : scan.risk_level === "Medium"
                                                            ? "bg-yellow-500 text-black"
                                                            : "bg-green-600 text-white"
                                                }`}
                                        >
                                            {scan.risk_level}
                                        </span>

                                    </td>

                                    <td className="p-4">
                                        {scan.scan_date}
                                    </td>

                                    <td className="p-4">

                                        <span className="rounded-full bg-green-600 px-3 py-1 text-sm font-semibold text-white">
                                            {scan.status}
                                        </span>

                                    </td>

                                    <td className="p-4">

                                        <div className="flex justify-center gap-3">

                                            <button
                                                onClick={() => handleView(scan)}
                                                className="rounded-lg bg-blue-600 p-2 transition hover:bg-blue-500"
                                                title="View Scan"
                                            >
                                                <FaEye />
                                            </button>

                                            <button
                                                onClick={() => handleDelete(scan)}
                                                className="rounded-lg bg-red-600 p-2 transition hover:bg-red-500"
                                                title="Delete Scan"
                                            >
                                                <FaTrash />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

            {showModal && selectedScan && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
                    <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111827] p-6 text-white shadow-2xl">

                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-3xl font-bold">
                                Scan Details
                            </h2>

                            <button
                                onClick={closeModal}
                                className="rounded-lg bg-red-600 p-2 hover:bg-red-500"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-slate-400">Target IP</p>
                                <p className="font-semibold">
                                    {selectedScan.scan.target_ip}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-400">Risk Level</p>
                                <p className="font-semibold">
                                    {selectedScan.scan.risk_level}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-400">Status</p>
                                <p className="font-semibold">
                                    {selectedScan.scan.status}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-400">Scan Date</p>
                                <p className="font-semibold">
                                    {selectedScan.scan.scan_date}
                                </p>
                            </div>
                        </div>
                        <div className="mt-8">
                            <h3 className="mb-4 text-2xl font-bold text-cyan-400">
                                Scan Summary
                            </h3>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                                <div className="rounded-xl bg-slate-800 p-4">
                                    <p className="text-slate-400">Risk Score</p>
                                    <p className="text-2xl font-bold">
                                        {selectedScan.scan.risk_score}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-slate-800 p-4">
                                    <p className="text-slate-400">Active Hosts</p>
                                    <p className="text-2xl font-bold">
                                        {selectedScan.scan.active_hosts}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-slate-800 p-4">
                                    <p className="text-slate-400">Open Ports</p>
                                    <p className="text-2xl font-bold">
                                        {selectedScan.scan.open_ports}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-slate-800 p-4">
                                    <p className="text-slate-400">Critical Services</p>
                                    <p className="text-2xl font-bold">
                                        {selectedScan.scan.critical_services}
                                    </p>
                                </div>

                            </div>
                        </div>
                        <div className="mt-8">

                            <h3 className="mb-4 text-2xl font-bold text-cyan-400">
                                Host Information
                            </h3>

                            {selectedScan.hosts.map((host) => (

                                <div
                                    key={host.id}
                                    className="rounded-xl border border-slate-700 bg-slate-800 p-5"
                                >

                                    <div className="grid grid-cols-2 gap-5">

                                        <div>
                                            <p className="text-slate-400">IP Address</p>
                                            <p className="font-semibold">{host.ip}</p>
                                        </div>

                                        <div>
                                            <p className="text-slate-400">Hostname</p>
                                            <p className="font-semibold">{host.hostname}</p>
                                        </div>

                                        <div>
                                            <p className="text-slate-400">Operating System</p>
                                            <p className="font-semibold">{host.operating_system}</p>
                                        </div>

                                        <div>
                                            <p className="text-slate-400">MAC Address</p>
                                            <p className="font-semibold">{host.mac_address}</p>
                                        </div>

                                        <div>
                                            <p className="text-slate-400">Vendor</p>
                                            <p className="font-semibold">{host.vendor}</p>
                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>
                        <div className="mt-8">

                            <h3 className="mb-4 text-2xl font-bold text-cyan-400">
                                Open Ports
                            </h3>

                            <div className="overflow-x-auto rounded-xl border border-slate-700">

                                <table className="w-full text-left">

                                    <thead className="bg-slate-800">

                                        <tr>

                                            <th className="p-3">Port</th>

                                            <th className="p-3">Service</th>

                                            <th className="p-3">Product</th>

                                            <th className="p-3">Version</th>

                                            <th className="p-3">Risk</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {selectedScan.ports.map((port) => (

                                            <tr
                                                key={port.id}
                                                className="border-t border-slate-700 hover:bg-slate-800"
                                            >

                                                <td className="p-3 font-semibold">
                                                    {port.port}
                                                </td>

                                                <td className="p-3">
                                                    {port.service}
                                                </td>

                                                <td className="p-3">
                                                    {port.product || "-"}
                                                </td>

                                                <td className="p-3">
                                                    {port.version || "-"}
                                                </td>

                                                <td className="p-3">

                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-bold
                                ${port.risk === "Critical"
                                                                ? "bg-red-600 text-white"
                                                                : port.risk === "High"
                                                                    ? "bg-orange-500 text-white"
                                                                    : port.risk === "Medium"
                                                                        ? "bg-yellow-500 text-black"
                                                                        : "bg-green-600 text-white"
                                                            }`}
                                                    >
                                                        {port.risk}
                                                    </span>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>
                        <div className="mt-8">

                            <h3 className="mb-4 text-2xl font-bold text-cyan-400">
                                Vulnerabilities
                            </h3>

                            <div className="overflow-x-auto rounded-xl border border-slate-700">

                                <table className="w-full text-left">

                                    <thead className="bg-slate-800">

                                        <tr>

                                            <th className="p-3">CVE ID</th>

                                            <th className="p-3">Service</th>

                                            <th className="p-3">Severity</th>

                                            <th className="p-3">CVSS</th>

                                            <th className="p-3">Description</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {selectedScan.vulnerabilities.map((vuln) => (

                                            <tr
                                                key={vuln.id}
                                                className="border-t border-slate-700 hover:bg-slate-800"
                                            >

                                                <td className="p-3 font-semibold text-cyan-400">
                                                    {vuln.cve}
                                                </td>

                                                <td className="p-3">
                                                    {vuln.service}
                                                </td>

                                                <td className="p-3">

                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-bold
                                ${vuln.severity === "Critical"
                                                                ? "bg-red-600 text-white"
                                                                : vuln.severity === "High"
                                                                    ? "bg-orange-500 text-white"
                                                                    : vuln.severity === "Medium"
                                                                        ? "bg-yellow-500 text-black"
                                                                        : "bg-green-600 text-white"
                                                            }`}
                                                    >
                                                        {vuln.severity}
                                                    </span>

                                                </td>

                                                <td className="p-3 font-semibold">
                                                    {vuln.cvss}
                                                </td>

                                                <td className="p-3">
                                                    {vuln.description}
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}